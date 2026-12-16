import { NextRequest, NextResponse } from 'next/server';
import { ENQUIRY_SERVICE_OPTIONS } from '@/config/pricing';
import { buildEnquirySummaryText } from '@/config/contact';
import { checkRateLimit } from '@/lib/rate-limit';
import { deliverEnquiry, generateReferenceId } from '@/lib/submissions';
import { enquirySchema, type EnquiryFieldErrors } from '@/lib/validation';

export const runtime = 'nodejs';

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

export async function POST(request: NextRequest) {
  try {
    // Enforce same-origin when Origin header is present (proxy-aware)
    const origin = request.headers.get('origin');
    const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
    const host = request.headers.get('host')?.trim();
    const allowedHosts = new Set([forwardedHost, host].filter(Boolean));
    if (origin && allowedHosts.size > 0) {
      try {
        const originHost = new URL(origin).host;
        if (!allowedHosts.has(originHost)) {
          return NextResponse.json(
            { ok: false, message: 'Cross-origin form submissions are not permitted.' },
            { status: 403 }
          );
        }
      } catch {
        return NextResponse.json(
          { ok: false, message: 'Invalid request origin.' },
          { status: 403 }
        );
      }
    }

    // Rate limiting
    const ip = getClientIp(request);
    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message: `Too many enquiries submitted recently. Please wait ${rate.retryAfterSeconds} seconds and try again.`,
        },
        {
          status: 429,
          headers: { 'Retry-After': String(rate.retryAfterSeconds) },
        }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, message: 'Invalid request payload.' },
        { status: 400 }
      );
    }

    const parsed = enquirySchema.safeParse(rawBody);
    if (!parsed.success) {
      const fieldErrors: EnquiryFieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === 'string' && !(field in fieldErrors)) {
          fieldErrors[field as keyof EnquiryFieldErrors] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          message: 'Please review the highlighted fields and try again.',
          fieldErrors,
        },
        { status: 422 }
      );
    }

    const data = parsed.data;

    // Silent drop if honeypot was populated
    if (data.companyWebsite && data.companyWebsite.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: generateReferenceId(),
          deliverySummary: 'Thank you for reaching out.',
          summaryText: '',
        },
        { status: 201 }
      );
    }

    // Basic automated-submission speed guard (1.2 seconds)
    if (typeof data.startedAt === 'number') {
      const elapsed = Date.now() - data.startedAt;
      if (elapsed >= 0 && elapsed < 1200) {
        return NextResponse.json(
          {
            ok: false,
            message: 'Submission arrived unusually quickly. Please wait a moment and submit again.',
          },
          { status: 429 }
        );
      }
    }

    const serviceOption = ENQUIRY_SERVICE_OPTIONS.find(
      (opt) => opt.value === data.interestedService
    );
    const serviceLabel = serviceOption ? serviceOption.label : data.interestedService;
    const referenceId = generateReferenceId();

    const record = {
      referenceId,
      submittedAt: new Date().toISOString(),
      fullName: data.fullName,
      businessName: data.businessName,
      phone: data.phone,
      city: data.city,
      interestedService: data.interestedService,
      serviceLabel,
      message: data.message,
      consentGiven: true as const,
      source: 'website-form' as const,
    };

    const delivery = await deliverEnquiry(record);
    const summaryText = buildEnquirySummaryText({
      referenceId,
      fullName: data.fullName,
      businessName: data.businessName,
      phone: data.phone,
      city: data.city,
      serviceLabel,
      message: data.message || undefined,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        deliverySummary: delivery.deliverySummary,
        summaryText,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[loyallmenu] Enquiry submission error:', error instanceof Error ? error.message : 'Unknown error');
    return NextResponse.json(
      {
        ok: false,
        message: 'We could not save your enquiry right now. Please try again shortly.',
      },
      { status: 500 }
    );
  }
}
