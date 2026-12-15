import type { Metadata } from 'next';
import { FAQS, SERVICE_LIST, SITE_INFO } from '@/data/roofing';

const DEFAULT_APP_URL = 'https://summit-roofing-co-liard.vercel.app';

export function getAppUrl(): string {
  return process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
    ? process.env.APP_URL.replace(/\/$/, '')
    : DEFAULT_APP_URL;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title.includes('Summit Roofing Co.')
    ? title
    : `${title} | Summit Roofing Co.`;
  return {
    title: title.includes('Summit Roofing Co.') ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      type: 'website',
      url: path,
      images: [
        {
          url: SITE_INFO.ogImage,
          width: 1600,
          height: 900,
          alt: 'Summit Roofing Co., Denver and Front Range Roofing',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [SITE_INFO.ogImage],
    },
  };
}

export function getLocalBusinessJsonLd() {
  const baseUrl = getAppUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'RoofingContractor',
    '@id': `${baseUrl}/#organization`,
    name: SITE_INFO.name,
    url: baseUrl,
    telephone: SITE_INFO.phoneHref.replace('tel:', ''),
    email: SITE_INFO.placeholderEmail,
    image: `${baseUrl}${SITE_INFO.ogImage}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_INFO.streetNote.split('·')[0].trim(),
      addressLocality: 'Denver',
      addressRegion: 'CO',
      addressCountry: 'US',
    },
    description:
      'Residential and commercial roofing contractor serving Denver and the Front Range: inspections, replacement, repair, storm damage restoration and premium material systems.',
    areaServed: [
      { '@type': 'City', name: 'Denver' },
      { '@type': 'City', name: 'Boulder' },
      { '@type': 'City', name: 'Golden' },
      { '@type': 'City', name: 'Highlands Ranch' },
      { '@type': 'City', name: 'Fort Collins' },
      { '@type': 'AdministrativeArea', name: 'Colorado Front Range' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Roofing services',
      itemListElement: SERVICE_LIST.map((svc) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: svc.title,
        },
      })),
    },
  };
}

export function getFaqPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function getBreadcrumbJsonLd(
  items: Array<{ name: string; item: string }>,
) {
  const baseUrl = getAppUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: entry.item.startsWith('http')
        ? entry.item
        : `${baseUrl}${entry.item === '/' ? '' : entry.item}`,
    })),
  };
}
