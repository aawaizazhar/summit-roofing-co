import type { MetadataRoute } from 'next';
import { PROJECTS, REGIONS, SERVICE_LIST } from '@/data/roofing';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
      ? process.env.APP_URL.replace(/\/$/, '')
      : 'http://localhost:3000';

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/storm-claims',
    '/projects',
    '/process',
    '/materials',
    '/service-areas',
    '/faqs',
    '/contact',
    '/free-estimate',
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));

  SERVICE_LIST.forEach((svc) => {
    entries.push({
      url: `${baseUrl}/services/${svc.key}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.75,
    });
  });

  PROJECTS.forEach((proj) => {
    entries.push({
      url: `${baseUrl}/projects/${proj.key}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  });

  REGIONS.forEach((region) => {
    entries.push({
      url: `${baseUrl}/service-areas/${region.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  });

  return entries;
}
