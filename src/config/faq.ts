export type FaqCategory = 'general' | 'menu' | 'loyalty' | 'combo' | 'pricing' | 'website';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  categories: FaqCategory[];
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'what-is-omni-sitee',
    question: 'What is loyallmenu?',
    answer:
      'loyallmenu provides digital solutions for restaurants and food businesses, including digital menus, loyalty cards and professional websites.',
    categories: ['general'],
  },
  {
    id: 'install-application',
    question: 'Do customers need to install an application?',
    answer:
      'No. Customer-facing digital experiences are designed to work through a web browser.',
    categories: ['general', 'menu', 'loyalty', 'combo'],
  },
  {
    id: 'customer-registration',
    question: 'Do customers need to register?',
    answer:
      'No mandatory conventional customer account is required for the standard customer experience.',
    categories: ['general', 'loyalty', 'combo'],
  },
  {
    id: 'how-digital-menu-works',
    question: 'How does the digital menu work?',
    answer:
      'Customers scan the restaurant QR code to open and explore the digital menu.',
    categories: ['menu'],
  },
  {
    id: 'how-loyalty-card-works',
    question: 'How does the loyalty card work?',
    answer:
      'Customers collect digital stamps for eligible purchases after purchase verification.',
    categories: ['loyalty'],
  },
  {
    id: 'second-qr-scan-combo',
    question: 'Is another QR scan required for loyalty in the combo?',
    answer:
      'No. The digital menu and loyalty experience are connected. Customers do not need a separate loyalty QR scan.',
    categories: ['combo', 'loyalty'],
  },
  {
    id: 'how-stamps-credited',
    question: 'How are loyalty stamps credited?',
    answer:
      'A stamp is credited after a qualifying purchase is verified through the supported purchase-verification method.',
    categories: ['loyalty', 'combo'],
  },
  {
    id: 'change-menu-prices',
    question: 'Can the restaurant change menu prices?',
    answer:
      'Menu editing capability is provided through the menu management system.',
    categories: ['menu', 'combo'],
  },
  {
    id: 'choose-own-reward',
    question: 'Can a restaurant choose its own reward?',
    answer:
      'Yes. The loyalty configuration can support eligible product and reward rules according to the implemented package.',
    categories: ['loyalty', 'combo'],
  },
  {
    id: 'purchase-single-service',
    question: 'Can I purchase only one service?',
    answer:
      'Yes. Digital Menu, Digital Loyalty Card and Full Website can be purchased separately.',
    categories: ['pricing', 'website', 'menu', 'loyalty'],
  },
  {
    id: 'what-are-setup-fees',
    question: 'What are setup fees?',
    answer:
      'Setup fees are one-time charges for configuring the selected digital solution.',
    categories: ['pricing'],
  },
  {
    id: 'what-is-monthly-fee',
    question: 'What is the monthly fee?',
    answer:
      'It is the recurring subscription fee for the selected service.',
    categories: ['pricing'],
  },
  {
    id: 'upgrade-later',
    question: 'Can I upgrade later?',
    answer:
      'Contact loyallmenu to discuss upgrading your package.',
    categories: ['pricing', 'combo'],
  },
  {
    id: 'how-to-get-started',
    question: 'How do I get started?',
    answer:
      'Contact our team through the website or the configured WhatsApp business contact.',
    categories: ['general', 'pricing', 'website'],
  },
] as const;

export function getFaqsByCategory(categories: FaqCategory[]): FaqItem[] {
  return FAQ_ITEMS.filter((item) =>
    item.categories.some((cat) => categories.includes(cat))
  );
}
