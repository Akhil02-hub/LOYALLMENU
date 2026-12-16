export const BRAND = {
  name: 'loyallmenu',
  displayName: 'loyallmenu',
  wordmarkLeft: 'OMNI',
  wordmarkRight: 'SITEE',
  category: 'Restaurant Technology Solutions',
  fullCategory: 'Restaurant Technology Solutions and Digital Business Experiences',
  primaryMessage: 'Your Business. A Better Digital Experience.',
  heroHeading: 'Your Business Deserves a Better Digital Experience.',
  heroSupporting:
    'We help restaurants simplify their digital operations, connect with customers and build a stronger online presence through smart digital menus, loyalty experiences and professional websites.',
  heroFootnote: "One partner for your restaurant's digital journey.",
  supportingMessage:
    'Digital menus, customer loyalty and professional websites designed to help restaurants grow and create better customer experiences.',
  positioning:
    'Helping restaurants build better digital experiences and stronger customer relationships.',
  footerDescription:
    'Practical digital menus, verified loyalty experiences and professional websites built for restaurants, cafés, bakeries and food businesses.',
  market: {
    country: 'India',
    countryCode: 'IN',
    currency: 'INR',
    currencySymbol: '₹',
    primaryRegion: 'Kodad',
    state: 'Telangana',
    regionSummary: 'Kodad, Telangana and surrounding regions in India',
  },
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://loyallmenu').replace(/\/+$/, ''),
  legalReviewNote:
    'Note: Confirm this policy text with your business and legal advisor before accepting live commercial subscriptions.',
} as const;
