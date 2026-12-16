export interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
}

export const PRIMARY_NAV: readonly NavItem[] = [
  { label: 'Home', href: '/', sectionId: 'top' },
  { label: 'Solutions', href: '/solutions', sectionId: 'solutions' },
  { label: 'How It Works', href: '/#how-it-works', sectionId: 'how-it-works' },
  { label: 'Pricing', href: '/pricing', sectionId: 'pricing' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/#faq', sectionId: 'faq' },
] as const;

export const FOOTER_COLUMNS = {
  solutions: [
    { label: 'Digital Menu', href: '/solutions/digital-menu' },
    { label: 'Digital Loyalty Card', href: '/solutions/loyalty-card' },
    { label: 'Menu + Loyalty Combo', href: '/solutions/menu-loyalty-combo' },
    { label: 'Full Business Website', href: '/solutions/business-website' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'FAQ', href: '/#faq' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms and Conditions', href: '/terms' },
    { label: 'Subscription & Cancellation', href: '/cancellation' },
  ],
} as const;
