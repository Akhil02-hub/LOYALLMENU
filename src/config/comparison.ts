import type { PackageId } from './pricing';

export type ComparisonStatus = 'Included' | 'Not included' | 'Available separately';

export interface ComparisonRow {
  feature: string;
  note?: string;
  values: Record<PackageId, ComparisonStatus>;
}

export const COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    feature: 'Digital QR menu',
    values: {
      'digital-menu': 'Included',
      'loyalty-card': 'Not included',
      'menu-loyalty-combo': 'Included',
      'business-website': 'Available separately',
    },
  },
  {
    feature: 'Food category management',
    values: {
      'digital-menu': 'Included',
      'loyalty-card': 'Not included',
      'menu-loyalty-combo': 'Included',
      'business-website': 'Available separately',
    },
  },
  {
    feature: 'Price and availability management',
    values: {
      'digital-menu': 'Included',
      'loyalty-card': 'Not included',
      'menu-loyalty-combo': 'Included',
      'business-website': 'Available separately',
    },
  },
  {
    feature: 'Digital stamp card',
    values: {
      'digital-menu': 'Not included',
      'loyalty-card': 'Included',
      'menu-loyalty-combo': 'Included',
      'business-website': 'Available separately',
    },
  },
  {
    feature: 'Reward management',
    values: {
      'digital-menu': 'Not included',
      'loyalty-card': 'Included',
      'menu-loyalty-combo': 'Included',
      'business-website': 'Available separately',
    },
  },
  {
    feature: 'Automatic verified loyalty credit',
    note: 'Triggered after qualifying purchase verification',
    values: {
      'digital-menu': 'Not included',
      'loyalty-card': 'Included',
      'menu-loyalty-combo': 'Included',
      'business-website': 'Available separately',
    },
  },
  {
    feature: 'Combined menu and loyalty interface',
    note: 'Single QR scan — no separate loyalty QR code',
    values: {
      'digital-menu': 'Not included',
      'loyalty-card': 'Not included',
      'menu-loyalty-combo': 'Included',
      'business-website': 'Available separately',
    },
  },
  {
    feature: 'Dedicated business website',
    note: 'Includes static/curated menu presentation section, not the QR menu dashboard',
    values: {
      'digital-menu': 'Available separately',
      'loyalty-card': 'Available separately',
      'menu-loyalty-combo': 'Available separately',
      'business-website': 'Included',
    },
  },
  {
    feature: 'Branding customisation',
    values: {
      'digital-menu': 'Included',
      'loyalty-card': 'Included',
      'menu-loyalty-combo': 'Included',
      'business-website': 'Included',
    },
  },
  {
    feature: 'Customer-facing interface',
    values: {
      'digital-menu': 'Included',
      'loyalty-card': 'Included',
      'menu-loyalty-combo': 'Included',
      'business-website': 'Included',
    },
  },
  {
    feature: 'Owner dashboard',
    note: 'For menu editing and/or loyalty & purchase verification',
    values: {
      'digital-menu': 'Included',
      'loyalty-card': 'Included',
      'menu-loyalty-combo': 'Included',
      'business-website': 'Not included',
    },
  },
] as const;
