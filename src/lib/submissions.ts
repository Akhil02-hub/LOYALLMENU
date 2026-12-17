import { randomBytes } from 'node:crypto';
import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

export interface StoredEnquiry {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  businessName: string;
  phone: string;
  city: string;
  interestedService: string;
  serviceLabel: string;
  message: string;
  consentGiven: true;
  source: 'website-form';
}

export interface DeliveryResult {
  webhookDelivered: boolean;
  deliverySummary: string;
}

export function generateReferenceId(): string {
  const now = new Date();
  const datePart = [
    now.getUTCFullYear(),
    String(now.getUTCMonth() + 1).padStart(2, '0'),
    String(now.getUTCDate()).padStart(2, '0'),
  ].join('');
  const token = randomBytes(3).toString('hex').toUpperCase();
  return `OMN-${datePart}-${token}`;
}

async function forwardToWebhook(record: StoredEnquiry): Promise<boolean> {
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    const secret = process.env.ENQUIRY_WEBHOOK_SECRET?.trim();
    if (secret) {
      headers['Authorization'] = `Bearer ${secret}`;
    }

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(record),
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`Webhook responded with HTTP ${res.status}`);
    }
    return true;
  } finally {
    clearTimeout(timeout);
  }
}

export async function deliverEnquiry(record: StoredEnquiry): Promise<DeliveryResult> {
  // Always deliver via webhook
  const webhookDelivered = await forwardToWebhook(record);

  if (!webhookDelivered) {
    throw new Error('Enquiry webhook endpoint is not configured. Set ENQUIRY_WEBHOOK_URL in Vercel env.');
  }

  const deliverySummary =
    'Forwarded to the configured team notification channel. Your enquiry has been recorded.';

  return { webhookDelivered, deliverySummary };
}
