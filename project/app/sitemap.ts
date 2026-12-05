import type { MetadataRoute } from 'next';
import { getAllCategories } from '@/lib/products';

const BASE = 'https://www.eenameena.com';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const categories = await getAllCategories().catch(() => []);

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: 'daily', priority: 1 },
    { url: `${BASE}/shop`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE}/collections`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/cart`, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${BASE}/wishlist`, changeFrequency: 'monthly', priority: 0.3 },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${BASE}/shop/${c.slug}`,
    changeFrequency: 'daily' as const,
    priority: 0.8,
  }));

  return [...staticPages, ...categoryPages];
}
