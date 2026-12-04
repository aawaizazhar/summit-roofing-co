import Link from 'next/link';
import AreasSection from '@/components/sections/AreasSection';
import CtaSection from '@/components/sections/CtaSection';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import { IconArrowUr, IconPhone } from '@/components/ui/SummitIcons';
import { REGIONS, SITE_INFO } from '@/data/roofing';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Service Areas, Denver & Front Range',
  description:
    'Roofing crews dispatched across Denver Metro, Boulder & North, Foothills & Mountain, and Northern Colorado. Check your ZIP coverage online.',
  path: '/service-areas',
});

export default function ServiceAreasPage() {
  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Service Areas', item: '/service-areas' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Service Areas' }]} />
          <span className="sheet-tag">
            <b>S-09</b> Service areas
          </span>
          <h1>
            Where the <span className="em-verdigris">line runs.</span>
          </h1>
          <p className="lead">
            One dispatch serving Denver Metro, Boulder &amp; North, the
            Foothills, and Northern Colorado. Check your 5-digit ZIP below or
            open any regional brief.
          </p>
          <div className="page-hero-actions">
            <ButtonLink variant="primary" href="/free-estimate">
              Request a Free Estimate
            </ButtonLink>
            <ButtonLink
              variant="phone"
              href={SITE_INFO.phoneHref}
              icon={<IconPhone />}
            >
              {SITE_INFO.phoneDisplay}
            </ButtonLink>
          </div>
        </div>
      </section>

      <AreasSection directLinks />

      <section
        className="section"
        style={{ background: 'var(--chalk-2)', borderTop: '1px solid var(--rule)' }}
        aria-label="Regional service briefs"
      >
        <div className="container">
          <div className="section-head">
            <div>
              <span className="sheet-tag">
                <b>+</b> Regional briefs
              </span>
              <h2>Explore Front Range corridors</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {REGIONS.map((reg) => (
              <Link
                key={reg.key}
                href={`/service-areas/${reg.slug}`}
                className="testi-sheet"
              >
                <span className="testi-sample-stamp">{reg.schedulingNote}</span>
                <h3>{reg.title}</h3>
                <p style={{ color: 'var(--ink-muted)', lineHeight: 1.6 }}>
                  {reg.overview}
                </p>
                <p style={{ fontSize: '0.875rem', fontFamily: 'var(--fm)' }}>
                  {reg.citiesSummary}
                </p>
                <span
                  style={{
                    marginTop: 'auto',
                    fontFamily: 'var(--fm)',
                    fontSize: '0.78rem',
                    color: 'var(--verdigris)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  Open region details <IconArrowUr />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
