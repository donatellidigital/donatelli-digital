import type { MetadataRoute } from 'next';

const baseUrl = 'https://donatellidigital.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/work/turn-it-up',
    '/work/aero-systems',
    '/work/kanso-living',
    '/work/lumina-architects'
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'monthly' : 'yearly',
    priority: route === '' ? 1 : 0.7
  }));
}
