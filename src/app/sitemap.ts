import type { MetadataRoute } from 'next';
import { BRAND } from '@/config/brand';
import { PRODUCTS } from '@/config/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BRAND.siteUrl}`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BRAND.siteUrl}/solutions`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BRAND.siteUrl}/pricing`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BRAND.siteUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BRAND.siteUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BRAND.siteUrl}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BRAND.siteUrl}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BRAND.siteUrl}/cancellation`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${BRAND.siteUrl}/solutions/${product.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: product.slug === 'menu-loyalty-combo' ? 0.95 : 0.85,
  }));

  return [...staticRoutes, ...productRoutes];
}
