function cleanEnv(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function cleanDigits(value: string | undefined): string | null {
  if (!value) return null;
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 ? digits : null;
}

function cleanUrl(value: string | undefined): string | null {
  const raw = cleanEnv(value);
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Contact & social channels read strictly from environment variables.
 * Never invent phone numbers, email addresses, or social URLs here.
 * Configure values in .env.local (see .env.example and README.md).
 */
export const CONTACT_CONFIG = {
  email: cleanEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  phone: cleanEnv(process.env.NEXT_PUBLIC_CONTACT_PHONE),
  whatsappNumber: cleanDigits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
  businessHours: cleanEnv(process.env.NEXT_PUBLIC_BUSINESS_HOURS),
  officeAddress: cleanEnv(process.env.NEXT_PUBLIC_OFFICE_ADDRESS),
  serviceArea: 'Kodad, Telangana & surrounding regions, India',
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      url: cleanUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: cleanUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    },
    {
      id: 'x',
      label: 'X',
      url: cleanUrl(process.env.NEXT_PUBLIC_X_URL),
    },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string | null {
  if (!CONTACT_CONFIG.whatsappNumber) return null;
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildEnquirySummaryText(params: {
  referenceId?: string;
  fullName: string;
  businessName: string;
  phone: string;
  city: string;
  serviceLabel: string;
  message?: string;
}): string {
  const lines = [
    `Hello loyallmenu, I would like to enquire about ${params.serviceLabel}.`,
    '',
    params.referenceId ? `Reference: ${params.referenceId}` : null,
    `Name: ${params.fullName}`,
    `Business: ${params.businessName}`,
    `Phone: ${params.phone}`,
    `City: ${params.city}`,
    `Interested Service: ${params.serviceLabel}`,
    params.message ? `Message: ${params.message}` : null,
  ].filter((line): line is string => line !== null);

  return lines.join('\n');
}

export const ENQUIRY_TYPES = [
  {
    title: 'New solution setup',
    description: 'Start with a Digital Menu, Loyalty Card, Combo, or Full Business Website for your outlet.',
    packageId: 'menu-loyalty-combo',
  },
  {
    title: 'Package upgrade enquiry',
    description: 'Already using one product and exploring how to connect a second service.',
    packageId: 'menu-loyalty-combo',
  },
  {
    title: 'Website build discussion',
    description: 'Share your restaurant story, photos, and pages you want on a dedicated website.',
    packageId: 'business-website',
  },
  {
    title: 'General guidance',
    description: 'Unsure which package suits your restaurant right now? Ask and we will walk through the options.',
    packageId: 'general-consultation',
  },
] as const;
