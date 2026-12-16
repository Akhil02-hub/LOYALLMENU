export type PackageId =
  | 'digital-menu'
  | 'loyalty-card'
  | 'menu-loyalty-combo'
  | 'business-website';

export interface PackagePricing {
  id: PackageId;
  code: string;
  name: string;
  shortName: string;
  tagline: string;
  setupFeeInr: number;
  monthlyFeeInr: number;
  isFlagship: boolean;
  badge?: string;
  ctaLabel: string;
  billingSummary: string;
  highlights: string[];
  clarificationNote: string;
}

/**
 * SINGLE SOURCE OF TRUTH FOR ALL PACKAGE PRICING.
 * Update amounts here to update every product section, detail page,
 * pricing card, comparison table, structured data, and savings calculation.
 */
export const PACKAGES: readonly PackagePricing[] = [
  {
    id: 'digital-menu',
    code: '01',
    name: 'Digital Menu',
    shortName: 'Digital Menu',
    tagline: 'A browser-based QR menu you can update whenever your dishes or prices change.',
    setupFeeInr: 999,
    monthlyFeeInr: 499,
    isFlagship: false,
    ctaLabel: 'Get Digital Menu',
    billingSummary: 'One-time setup plus recurring monthly subscription',
    highlights: [
      'Restaurant-specific QR code & branded menu',
      'Categories, food photos, descriptions & INR pricing',
      'Veg / non-veg identification & bestseller labels',
      'Live availability controls & menu editing dashboard',
      'QR engagement analytics',
      'Optional multilingual menu support',
    ],
    clarificationNote:
      'Designed for menu browsing and discovery. Online ordering and online payments are not included unless separately implemented.',
  },
  {
    id: 'loyalty-card',
    code: '02',
    name: 'Digital Loyalty Card',
    shortName: 'Loyalty Card',
    tagline: 'Replace paper stamp cards with a verified digital loyalty programme.',
    setupFeeInr: 999,
    monthlyFeeInr: 499,
    isFlagship: false,
    ctaLabel: 'Get Loyalty Card',
    billingSummary: 'One-time setup plus recurring monthly subscription',
    highlights: [
      'Branded browser-based digital stamp card',
      'Customisable reward rules (e.g. Buy 6 Get 1 Free)',
      'Product-specific loyalty campaigns',
      'Customer progress tracking & loyalty history',
      'Duplicate transaction prevention & status tracking',
      'Reward redemption & loyalty analytics',
    ],
    clarificationNote:
      'Stamps are credited only after a qualifying purchase is verified—never from a page visit alone.',
  },
  {
    id: 'menu-loyalty-combo',
    code: '03',
    name: 'Menu + Loyalty Combo',
    shortName: 'Menu + Loyalty Combo',
    tagline: 'One QR code connecting your digital menu and verified loyalty card.',
    setupFeeInr: 1499,
    monthlyFeeInr: 699,
    isFlagship: true,
    badge: 'Best Value',
    ctaLabel: 'Choose the Combo',
    billingSummary: 'One-time setup plus recurring monthly subscription',
    highlights: [
      'Everything in Digital Menu + Digital Loyalty Card',
      'Single QR scan — no separate loyalty QR code needed',
      'Unified browser interface for menu and stamps',
      'Automatic backend stamp credit after purchase verification',
      'No mandatory app install or conventional account',
      'Duplicate purchase protection & optional recovery',
    ],
    clarificationNote:
      'Purchase verification runs via integrated ordering/payment, supported POS, or authorised staff confirmation from the dashboard.',
  },
  {
    id: 'business-website',
    code: '04',
    name: 'Full Business Website',
    shortName: 'Business Website',
    tagline: 'A dedicated, mobile-responsive online home for your restaurant brand.',
    setupFeeInr: 4999,
    monthlyFeeInr: 199,
    isFlagship: false,
    ctaLabel: 'Build My Website',
    billingSummary: 'One-time setup plus recurring monthly subscription',
    highlights: [
      'Custom-branded homepage, story & about section',
      'Menu presentation, food gallery & special offers',
      'Google Maps location & WhatsApp contact option',
      'Instagram and social links with contact CTAs',
      'Customer testimonials section (when you supply them)',
      'Mobile-responsive layout & basic SEO setup',
    ],
    clarificationNote:
      'Custom domain registration, extensive redesigns or third-party hosting extras are governed by your service agreement, not assumed free.',
  },
] as const;

export const PACKAGE_MAP: Record<PackageId, PackagePricing> = PACKAGES.reduce(
  (acc, pkg) => {
    acc[pkg.id] = pkg;
    return acc;
  },
  {} as Record<PackageId, PackagePricing>
);

export function getPackagePricing(id: PackageId): PackagePricing {
  return PACKAGE_MAP[id];
}

export function getComboSavings() {
  const menu = PACKAGE_MAP['digital-menu'];
  const loyalty = PACKAGE_MAP['loyalty-card'];
  const combo = PACKAGE_MAP['menu-loyalty-combo'];

  const separateSetupInr = menu.setupFeeInr + loyalty.setupFeeInr;
  const separateMonthlyInr = menu.monthlyFeeInr + loyalty.monthlyFeeInr;

  return {
    menu,
    loyalty,
    combo,
    separateSetupInr,
    separateMonthlyInr,
    setupSavingsInr: separateSetupInr - combo.setupFeeInr,
    monthlySavingsInr: separateMonthlyInr - combo.monthlyFeeInr,
  };
}

export const ENQUIRY_SERVICE_OPTIONS: readonly { value: string; label: string }[] = [
  ...PACKAGES.map((pkg) => ({
    value: pkg.id,
    label: pkg.name,
  })),
  { value: 'general-consultation', label: 'Not sure yet — help me choose' },
];
