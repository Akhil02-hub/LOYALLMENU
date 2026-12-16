import type { PackageId } from './pricing';

export interface JourneyStep {
  step: string;
  title: string;
  description: string;
}

export interface ProductDetail {
  slug: PackageId;
  code: string;
  label: string;
  name: string;
  headline: string;
  shortDescription: string;
  problemTitle: string;
  problemSolved: string;
  keyBenefit: string;
  features: string[];
  journey: JourneyStep[];
  idealFor: string[];
  importantNotes: {
    title: string;
    points: string[];
  };
  seoTitle: string;
  seoDescription: string;
}

export const PRODUCTS: readonly ProductDetail[] = [
  {
    slug: 'digital-menu',
    code: '01',
    label: 'Product 01',
    name: 'Digital Menu',
    headline: 'Your Entire Menu. One Simple Scan.',
    shortDescription:
      'Give customers a modern way to discover your food and explore your restaurant menu directly from their smartphones.',
    problemTitle: 'The problem it solves',
    problemSolved:
      'Printed menus wear out, carry crossed-out prices, and force you to reprint entire batches whenever an ingredient cost shifts or a dish runs out for the evening. Static PDF uploads are equally frustrating to pinch-and-zoom on a phone.',
    keyBenefit:
      'Update your menu whenever you need. No repeated printing. No outdated prices.',
    features: [
      'Restaurant-specific QR code',
      'Mobile-friendly digital menu',
      'Food categories',
      'Food photographs',
      'Item descriptions',
      'Food pricing',
      'Veg / non-veg identification',
      'Bestseller labels',
      'Recommended items',
      'Availability management',
      'Menu editing dashboard',
      'Restaurant logo and branding',
      'Optional multilingual menu',
      'QR engagement analytics',
    ],
    journey: [
      {
        step: '01',
        title: 'Scan QR code',
        description: 'Customer scans your restaurant-specific QR code at the table or counter.',
      },
      {
        step: '02',
        title: 'Opens in the browser',
        description: 'The branded digital menu opens directly in their mobile browser—no app download needed.',
      },
      {
        step: '03',
        title: 'Explore food categories',
        description: 'Guests switch smoothly across starters, biryani, main course, beverages and desserts.',
      },
      {
        step: '04',
        title: 'View photos, details & prices',
        description: 'Clear food photographs, veg/non-veg indicators, descriptions and current INR prices.',
      },
      {
        step: '05',
        title: 'See current availability',
        description: 'Items marked unavailable in your dashboard are reflected cleanly for guests.',
      },
    ],
    idealFor: ['Dine-in restaurants', 'Family dining & biryani houses', 'Cafés & bakeries', 'Quick-service counters'],
    importantNotes: {
      title: 'Scope & clarity',
      points: [
        'Digital Menu is a browser-based menu discovery and presentation interface.',
        'Online ordering and online payment processing are not included unless separately scoped and implemented.',
        'Multilingual menu display is available as an optional configuration when translated copy is provided.',
      ],
    },
    seoTitle: 'Digital Menu — QR Menu for Restaurants',
    seoDescription:
      'Branded browser-based QR digital menus for restaurants, cafés and bakeries. Update prices, dishes and availability anytime without reprinting.',
  },
  {
    slug: 'loyalty-card',
    code: '02',
    label: 'Product 02',
    name: 'Digital Loyalty Card',
    headline: 'Give Customers a Reason to Come Back.',
    shortDescription:
      'Replace traditional paper stamp cards with a digital loyalty experience that encourages customers to return and purchase eligible products.',
    problemTitle: 'The problem it solves',
    problemSolved:
      'Paper punch cards get lost in wallets, damaged, left at home, or easily misplaced—so regular guests miss the reward you wanted to give them, and owners have no clear view of repeat progress or duplicate redemptions.',
    keyBenefit:
      'Run simple, verifiable campaigns like Buy 6 Get 1 Free without printing paper cards or asking guests to install an app.',
    features: [
      'Digital stamp card',
      'Customisable reward rules',
      'Product-specific loyalty campaigns',
      'Buy 6 Get 1 Free structure',
      'Customer progress tracking',
      'Loyalty history',
      'Reward redemption',
      'Duplicate transaction prevention',
      'Reward status management',
      'Restaurant branding',
      'Loyalty analytics',
      'Campaign settings',
    ],
    journey: [
      {
        step: '01',
        title: 'Access the digital card',
        description: 'Customer opens the restaurant’s branded digital loyalty card in their browser.',
      },
      {
        step: '02',
        title: 'Make a qualifying purchase',
        description: 'Customer buys an eligible item defined in your active loyalty campaign.',
      },
      {
        step: '03',
        title: 'Purchase is validated',
        description: 'The completed purchase is verified before any loyalty progress is credited.',
      },
      {
        step: '04',
        title: 'Loyalty stamp is credited',
        description: 'Once verified, the stamp is recorded with duplicate transaction prevention.',
      },
      {
        step: '05',
        title: 'View updated progress',
        description: 'Customer sees their updated stamp slots and loyalty history clearly.',
      },
      {
        step: '06',
        title: 'Redeem eligible reward',
        description: 'When all required stamps are completed, the restaurant verifies and marks the reward redeemed.',
      },
    ],
    idealFor: ['Coffee shops & cafés', 'Bakeries & dessert counters', 'Tea bars & beverage outlets', 'Repeat-visit restaurants'],
    importantNotes: {
      title: 'Verification & fairness',
      points: [
        'Stamps are awarded strictly for verified qualifying purchases, never merely for opening a card or scanning a code.',
        'Duplicate transaction prevention helps protect your reward budget from repeat submissions of the same purchase.',
        'Reward rules and eligible products are configurable within the implemented package.',
      ],
    },
    seoTitle: 'Digital Loyalty Card — Stamp Cards for Restaurants & Cafés',
    seoDescription:
      'Replace paper punch cards with a verified digital loyalty stamp card for cafés, bakeries and restaurants. Run campaigns like Buy 6 Get 1 Free.',
  },
  {
    slug: 'menu-loyalty-combo',
    code: '03',
    label: 'Product 03 · Flagship',
    name: 'Menu + Loyalty Combo',
    headline: 'One QR. A Complete Customer Experience.',
    shortDescription:
      'Combine a professional digital menu and a smart loyalty programme into one connected experience—with no separate loyalty QR scan required.',
    problemTitle: 'The problem it solves',
    problemSolved:
      'Running a separate QR code for menus and another standee for loyalty creates friction at the table and counter. Most diners ignore the second QR code entirely, while staff struggle to juggle disconnected tools or manually hand out stamps.',
    keyBenefit:
      'Customers do not need to scan a separate loyalty QR code. One scan connects menu browsing and verified loyalty progress in the same browser experience.',
    features: [
      'Complete Digital Menu features included',
      'Complete Digital Loyalty Card features included',
      'Single restaurant QR code — no second loyalty QR scan',
      'Connected menu and loyalty browser interface',
      'Automatic backend stamp credit after purchase verification',
      'No mandatory app installation',
      'No mandatory conventional customer account',
      'Persistent browser-based customer identification',
      'Duplicate purchase protection',
      'Optional recovery method if device or browser data is lost',
      'Unified QR, menu & loyalty management',
      'Savings on both setup and monthly fees vs separate plans',
    ],
    journey: [
      {
        step: '01',
        title: 'Scan once',
        description: 'Customer scans the restaurant’s menu QR code. No second QR code is required.',
      },
      {
        step: '02',
        title: 'Explore the menu',
        description: 'The customer browses the full digital menu directly in their browser.',
      },
      {
        step: '03',
        title: 'Loyalty access',
        description: 'The loyalty experience lives inside the exact same connected digital experience.',
      },
      {
        step: '04',
        title: 'Make a qualifying purchase',
        description: 'The customer purchases an eligible product included in the loyalty campaign.',
      },
      {
        step: '05',
        title: 'Automatic loyalty update',
        description: 'After the purchase is verified, the backend automatically credits the eligible loyalty stamp.',
      },
      {
        step: '06',
        title: 'View progress',
        description: 'The customer checks their updated loyalty progress inside the same connected interface.',
      },
      {
        step: '07',
        title: 'Redeem reward',
        description: 'Once eligible, the restaurant verifies and marks the reward as redeemed.',
      },
    ],
    idealFor: ['Growing restaurants & bistros', 'Specialty cafés', 'Bakeries & cloud-kitchen counters', 'Owners wanting one unified customer flow'],
    importantNotes: {
      title: 'How purchase verification works (important)',
      points: [
        'A QR scan alone is never treated as proof of purchase. Rewards are strictly tied to verified qualifying purchases, not merely menu visits.',
        'Supported verification paths include: integrated ordering and payment confirmation, supported POS integration, or a secure purchase-confirmation action by an authorised staff member from the staff dashboard.',
        'If a restaurant does not use an ordering or POS integration, an authorised staff member verifies the completed purchase; the backend then credits the eligible stamp automatically without manual stamp issuing.',
        'No separate loyalty QR scan is ever required from the customer.',
      ],
    },
    seoTitle: 'Menu + Loyalty Combo — One QR Experience (Flagship)',
    seoDescription:
      'Combine a digital QR menu and verified loyalty card under one QR code. No second loyalty scan, automatic backend stamp credit after purchase verification.',
  },
  {
    slug: 'business-website',
    code: '04',
    label: 'Product 04',
    name: 'Full Business Website',
    headline: 'Your Business Deserves Its Own Digital Home.',
    shortDescription:
      'Create a professional online presence where customers can discover your restaurant, explore its identity, view its food and connect with your business.',
    problemTitle: 'The problem it solves',
    problemSolved:
      'Relying solely on a social profile or a scattered listing leaves guests hunting for your menu, location, opening hours, and contact details. A dedicated website puts everything about your restaurant in one credible place you control.',
    keyBenefit:
      'Your restaurant gets a professional digital identity that you can share on Google, Instagram, WhatsApp and anywhere your customers discover you.',
    features: [
      'Premium homepage',
      'Restaurant branding',
      'About section & restaurant story',
      'Menu presentation',
      'Food gallery',
      'Contact information',
      'Business location',
      'Google Maps integration',
      'WhatsApp contact option',
      'Instagram and social media links',
      'Customer testimonials section',
      'Special offers section',
      'Mobile-responsive design',
      'Basic SEO configuration',
      'Contact CTA',
      'Professional footer',
    ],
    journey: [
      {
        step: '01',
        title: 'Discover your link',
        description: 'Guests tap your website link from Google Search, Maps, Instagram bio or WhatsApp.',
      },
      {
        step: '02',
        title: 'Experience your brand',
        description: 'They arrive on a fast, mobile-responsive homepage designed around your restaurant identity.',
      },
      {
        step: '03',
        title: 'Browse story, photos & menu',
        description: 'Visitors read about your kitchen, browse the food gallery, special offers and menu presentation.',
      },
      {
        step: '04',
        title: 'Connect or navigate',
        description: 'Clear links open Google Maps directions, WhatsApp contact or phone details in one tap.',
      },
    ],
    idealFor: ['Independent restaurants', 'New food outlets launching locally', 'Bakeries & catering kitchens', 'Established eateries upgrading their online presence'],
    importantNotes: {
      title: 'Scope & clarity',
      points: [
        'This package does not automatically include the standalone Digital QR Menu dashboard or Digital Loyalty Card system; those are available separately.',
        'Domain registration fees, unlimited redesigns, unlimited content changes, or extra hosting services are not promised unless explicitly specified in your signed service agreement.',
        'Customer testimonials are published only when verified real testimonials are supplied by the restaurant.',
      ],
    },
    seoTitle: 'Full Business Website for Restaurants & Food Businesses',
    seoDescription:
      'A dedicated, mobile-responsive website for your restaurant with story, menu presentation, food gallery, Google Maps, WhatsApp link and basic SEO.',
  },
] as const;

export function getProductBySlug(slug: string): ProductDetail | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export const COMBO_VERIFICATION_FLOW = [
  { step: '01', label: 'QR Menu', detail: 'Guest scans once' },
  { step: '02', label: 'Product Purchase', detail: 'Eligible item bought' },
  { step: '03', label: 'Verification', detail: 'POS, order or staff confirm' },
  { step: '04', label: 'Auto Loyalty Credit', detail: 'Backend issues stamp' },
  { step: '05', label: 'Reward', detail: 'Verified redemption' },
] as const;

export const VERIFICATION_MECHANISMS = [
  {
    title: 'Integrated ordering & payment confirmation',
    description:
      'When connected to a supported online ordering or payment flow, completed transaction confirmation triggers verification automatically.',
  },
  {
    title: 'Supported POS integration',
    description:
      'Where a compatible point-of-sale system is integrated, verified closed bills containing eligible items confirm the qualifying purchase.',
  },
  {
    title: 'Authorised staff dashboard confirmation',
    description:
      'No ordering or POS integration? An authorised staff member confirms the completed purchase in the dashboard, and the backend automatically credits the stamp—no manual stamp issuing.',
  },
] as const;
