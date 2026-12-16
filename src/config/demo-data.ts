/**
 * CLEARLY LABELLED FICTIONAL SAMPLE DATA FOR INTERACTIVE DEMOS ONLY.
 * These sample outlets are not real loyallmenu clients.
 */

export type MenuCategoryId =
  | 'starters'
  | 'biryani'
  | 'main-course'
  | 'beverages'
  | 'desserts';

export interface DemoMenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  priceInr: number;
  isVeg: boolean;
  isAvailable: boolean;
  tag?: 'Bestseller' | 'Recommended' | 'Loyalty Eligible';
  image: string | null;
  imageAlt: string;
  spiceLevel?: 'Mild' | 'Medium' | 'Spiced';
}

export const DEMO_RESTAURANT = {
  name: 'Kaveri Kitchen',
  badge: 'Sample Restaurant · Demo',
  tagline: 'Regional Indian dining & slow-cooked biryanis',
  story:
    'A fictional sample restaurant showcasing how loyallmenu presents your kitchen, signature dishes, gallery and contact details in one calm, cohesive website.',
  cityLabel: 'Sample Location · Demo Preview',
  addressLine: '14 Station Road, Sample City, Telangana',
  hours: 'Daily · 11:30 AM – 10:30 PM',
  heroImage: '/images/demo/hero-restaurant.jpg',
  heroImageAlt: 'Sample restaurant sunlit dining table set with stoneware and linen napkins',
  specialOffer: {
    title: 'Sample Lunch Table Highlight',
    detail: 'Example slot for sharing a seasonal dish, festival menu or weekday special.',
  },
} as const;

export const DEMO_CAFE = {
  name: 'Roast & Co.',
  badge: 'Sample Café · Demo',
  eligibleItem: 'Signature Brass Filter Coffee',
  eligiblePriceInr: 120,
  ruleLabel: 'Buy 6 Get 1 Free',
  requiredStamps: 6,
  image: '/images/demo/filter-coffee.jpg',
  imageAlt: 'Froth-topped South Indian filter coffee in a matte brass tumbler and davara',
} as const;

export const DEMO_MENU_CATEGORIES: readonly { id: MenuCategoryId; label: string }[] = [
  { id: 'starters', label: 'Starters' },
  { id: 'biryani', label: 'Biryani' },
  { id: 'main-course', label: 'Main Course' },
  { id: 'beverages', label: 'Beverages' },
  { id: 'desserts', label: 'Desserts' },
] as const;

export const DEMO_MENU_ITEMS: readonly DemoMenuItem[] = [
  {
    id: 'paneer-tikka',
    category: 'starters',
    name: 'Smoked Paneer Tikka',
    description:
      'Cottage cheese marinated in hung curd and roasted spices, char-grilled with bell peppers and mint chutney.',
    priceInr: 260,
    isVeg: true,
    isAvailable: true,
    tag: 'Recommended',
    image: '/images/demo/paneer-tikka.jpg',
    imageAlt: 'Charred tandoori paneer tikka served on a matte cream stoneware plate with mint chutney',
    spiceLevel: 'Medium',
  },
  {
    id: 'pepper-chicken',
    category: 'starters',
    name: 'Karivepaku Pepper Chicken',
    description:
      'Boneless chicken pan-roasted with crushed black pepper, shallots and crisp curry leaves, finished with lime.',
    priceInr: 310,
    isVeg: false,
    isAvailable: true,
    tag: 'Bestseller',
    image: '/images/demo/pepper-chicken.jpg',
    imageAlt: 'Roasted South Indian pepper chicken fry with crisp curry leaves in a dark ceramic bowl',
    spiceLevel: 'Spiced',
  },
  {
    id: 'hyderabadi-biryani',
    category: 'biryani',
    name: 'Hyderabadi Chicken Dum Biryani',
    description:
      'Long-grain saffron basmati and spiced chicken slow-sealed in a clay handi, served with cool cucumber raita.',
    priceInr: 340,
    isVeg: false,
    isAvailable: true,
    tag: 'Bestseller',
    image: '/images/demo/hyderabadi-biryani.jpg',
    imageAlt: 'Hyderabadi chicken dum biryani in a terracotta clay handi with saffron rice and raita',
    spiceLevel: 'Medium',
  },
  {
    id: 'veg-biryani',
    category: 'biryani',
    name: 'Subz Cashew Dum Biryani',
    description:
      'Fragrant basmati layered with seasonal vegetables, toasted cashews, caramelised onions and fresh mint.',
    priceInr: 250,
    isVeg: true,
    isAvailable: true,
    tag: 'Recommended',
    image: '/images/demo/veg-biryani.jpg',
    imageAlt: 'Vegetable subz dum biryani topped with toasted cashews and herbs in a cream bowl',
    spiceLevel: 'Mild',
  },
  {
    id: 'butter-chicken',
    category: 'main-course',
    name: 'Classic Butter Chicken',
    description:
      'Tandoor-roasted chicken simmered in a smooth tomato-cashew gravy finished with kasuri methi. Best paired with naan.',
    priceInr: 330,
    isVeg: false,
    isAvailable: true,
    tag: 'Bestseller',
    image: '/images/demo/butter-chicken.jpg',
    imageAlt: 'Velvety butter chicken curry beside folded garlic naan on ivory linen',
    spiceLevel: 'Mild',
  },
  {
    id: 'dal-makhani',
    category: 'main-course',
    name: 'Slow-Simmered Dal Makhani',
    description:
      'Whole black lentils cooked overnight with tomatoes, subtle ginger and a light swirl of fresh cream.',
    priceInr: 230,
    isVeg: true,
    isAvailable: true,
    tag: 'Recommended',
    image: '/images/demo/dal-makhani.jpg',
    imageAlt: 'Slow-simmered dark glossy dal makhani in an olive-charcoal handmade ceramic bowl',
    spiceLevel: 'Mild',
  },
  {
    id: 'filter-coffee',
    category: 'beverages',
    name: 'Signature Filter Coffee',
    description:
      'Freshly pulled Chikmagalur decoction frothed with hot milk and served in a warm brass davara tumbler.',
    priceInr: 90,
    isVeg: true,
    isAvailable: true,
    tag: 'Loyalty Eligible',
    image: '/images/demo/filter-coffee.jpg',
    imageAlt: 'South Indian frothy filter coffee in a brushed brass tumbler and davara',
  },
  {
    id: 'mango-lassi',
    category: 'beverages',
    name: 'Saffron Mango Lassi',
    description:
      'Chilled churned yoghurt blended with ripe mango pulp, garnished with crushed pistachios and saffron strands.',
    priceInr: 130,
    isVeg: true,
    isAvailable: true,
    image: '/images/demo/mango-lassi.jpg',
    imageAlt: 'Chilled golden mango lassi in a fluted glass topped with pistachios and saffron',
  },
  {
    id: 'gulab-jamun',
    category: 'desserts',
    name: 'Warm Cardamom Gulab Jamun',
    description:
      'Soft golden khoya dumplings steeped in light rose-cardamom syrup, finished with slivered pistachios.',
    priceInr: 110,
    isVeg: true,
    isAvailable: true,
    tag: 'Bestseller',
    image: '/images/demo/gulab-jamun.jpg',
    imageAlt: 'Warm golden gulab jamun in saffron syrup inside a shallow cream ceramic saucer',
  },
  {
    id: 'kulfi-unavailable',
    category: 'desserts',
    name: 'Matka Pista Kulfi',
    description:
      'Example of an item toggled off from the owner dashboard when stock finishes during service.',
    priceInr: 120,
    isVeg: true,
    isAvailable: false,
    image: null,
    imageAlt: 'Temporarily unavailable dessert sample row',
  },
] as const;

export const DEMO_GALLERY_IMAGES = [
  {
    src: '/images/demo/hyderabadi-biryani.jpg',
    alt: 'Hyderabadi chicken dum biryani in terracotta handi',
    caption: 'Handi Dum Biryani',
  },
  {
    src: '/images/demo/paneer-tikka.jpg',
    alt: 'Smoked paneer tikka starter with mint chutney',
    caption: 'Tandoor Starters',
  },
  {
    src: '/images/demo/dal-makhani.jpg',
    alt: 'Slow-simmered dal makhani on limestone',
    caption: 'Slow-Cooked Mains',
  },
  {
    src: '/images/demo/gulab-jamun.jpg',
    alt: 'Warm cardamom gulab jamun dessert',
    caption: 'House Desserts',
  },
] as const;
