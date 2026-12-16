export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  businessName: string;
  city: string;
}

/**
 * Configurable About page content.
 * Keep statements honest and grounded. Do not add fabricated metrics,
 * awards, founders, or client testimonials.
 */
export const ABOUT_CONFIG = {
  eyebrow: 'About loyallmenu',
  heading: 'Making Digital Experiences More Accessible for Businesses.',
  lead:
    'Good food deserves a clear, thoughtful digital presence—without complicated software or unpredictable agency processes.',
  storyParagraphs: [
    'loyallmenu was created around a straightforward observation: independent restaurants, cafés, bakeries and food outlets put immense care into their kitchens and hospitality, yet their everyday digital touchpoints are often overlooked. Outdated printed menus, lost paper punch cards, and missing websites quietly make it harder for customers to discover and return to great local businesses.',
    'Many software platforms are built for massive chains—crowded with features a neighbourhood eatery does not need and pricing that is hard to read. On the other hand, quick makeshift fixes rarely reflect the pride a business owner has in their brand.',
    'Beginning with local businesses in Kodad, Telangana and surrounding regions across India, loyallmenu focuses on practical, dependable restaurant technology: clean browser-based digital menus, verified digital loyalty cards, a unified single-QR combo, and dedicated business websites.',
    'We care about usable design, honest pricing, and technology that stays out of the way of good service. Our goal is to be a calm, reliable partner as local food businesses build a stronger digital presence.',
  ],
  mission: {
    title: 'Our Mission',
    body:
      'To give independent restaurants and food businesses simple, well-crafted and transparent digital tools that make everyday operations smoother and customer experiences noticeably better.',
  },
  vision: {
    title: 'Our Vision',
    body:
      'To make thoughtful, reliable digital experiences accessible to food businesses of every size—starting locally in Kodad and growing alongside the businesses we serve across India.',
  },
  principles: [
    {
      index: '01',
      title: 'Simplicity',
      description: 'Digital experiences that customers can understand immediately.',
    },
    {
      index: '02',
      title: 'Professionalism',
      description: 'Thoughtful interfaces that strengthen your brand identity.',
    },
    {
      index: '03',
      title: 'Practical Technology',
      description: 'Solutions designed around real restaurant business needs.',
    },
  ],
  /**
   * Populate only when verified real team profiles are ready to publish.
   */
  team: [] as TeamMember[],
} as const;

/**
 * Populate ONLY with genuine, verified customer testimonials with permission.
 * When empty, the TestimonialsSection component does not render.
 */
export const VERIFIED_TESTIMONIALS: TestimonialItem[] = [];
