import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/cart', '/wishlist', '/account'],
    },
    sitemap: 'https://www.eenameena.com/sitemap.xml',
  };
}
