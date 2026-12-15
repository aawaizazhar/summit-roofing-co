import type { Metadata, Viewport } from 'next';
import { Archivo, IBM_Plex_Mono, Source_Serif_4 } from 'next/font/google';
import React from 'react';
import { SITE_INFO } from '@/data/site-shell';
import { getAppUrl, getLocalBusinessJsonLd } from '@/lib/seo';
import MobileStickyBar from '@/components/layout/MobileStickyBar';
import PageTransition from '@/components/layout/PageTransition';
import SheetFrame from '@/components/layout/SheetFrame';
import SiteFooter from '@/components/layout/SiteFooter';
import ModalGateway from '@/components/modals/ModalGateway';
import SiteHeader from '@/components/navigation/SiteHeader';
import { SiteProvider } from '@/components/providers/SiteContext';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal'],
  variable: '--font-archivo',
  display: 'swap',
});

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal'],
  variable: '--font-mono',
  display: 'swap',
});

const appUrl = getAppUrl();

export const viewport: Viewport = {
  themeColor: '#13171A',
};

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: 'Summit Roofing Co. | The Roof Report, Denver Roofing Contractor',
    template: '%s | Summit Roofing Co.',
  },
  description:
    'Summit Roofing Co. builds documented roof assemblies for homes and commercial buildings across Denver and the Front Range. Inspections, replacement, repair, storm restoration.',
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'WFrBTXi81XWT7n8UJNtVou2zH0epqAJqsmem3Z7y3S4',
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 44'%3E%3Crect width='44' height='44' fill='%2313171A'/%3E%3Cpath d='M4 28 L22 14 L40 28' stroke='%23DC8252' stroke-width='3.5' fill='none'/%3E%3Cpath d='M6 34 H38' stroke='%2372C2B2' stroke-width='2'/%3E%3C/svg%3E",
  },
  openGraph: {
    title: 'Summit Roofing Co. | Built to protect what matters.',
    description:
      'Documented residential and commercial roofing across Denver and the Front Range. Inspections, replacement, repair, storm restoration.',
    type: 'website',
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
    title: 'Summit Roofing Co. | Built to protect what matters.',
    description:
      'Documented residential and commercial roofing across Denver and the Front Range. Inspections, replacement, repair, storm restoration.',
    images: [SITE_INFO.ogImage],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessJsonLd = getLocalBusinessJsonLd();

  return (
    <html
      lang="en"
      className={`${archivo.variable} ${sourceSerif.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteProvider>
          <SheetFrame />
          <SiteHeader />
          <main id="main">
            <PageTransition>{children}</PageTransition>
          </main>
          <SiteFooter />
          <MobileStickyBar />
          <ModalGateway />
        </SiteProvider>
      </body>
    </html>
  );
}
