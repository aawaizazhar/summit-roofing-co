import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CtaSection from '@/components/sections/CtaSection';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import GradedImage from '@/components/ui/GradedImage';
import {
  IconArrowUr,
  IconClock,
  IconPhone,
  IconPin,
} from '@/components/ui/SummitIcons';
import { PROJECTS, REGIONS, SERVICE_LIST, SITE_INFO } from '@/data/roofing';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { findRegionBySlug } from '@/lib/validation';

export function generateStaticParams() {
  return REGIONS.map((reg) => ({ slug: reg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const region = findRegionBySlug(slug);
  if (!region) {
    return buildPageMetadata({
      title: 'Region Not Found',
      description: 'Requested service region was not found.',
      path: `/service-areas/${slug}`,
    });
  }
  return buildPageMetadata({
    title: `${region.title} Roofing`,
    description: `${region.overview} Serving ${region.cities.join(', ')}.`,
    path: `/service-areas/${region.slug}`,
  });
}

export default async function RegionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const region = findRegionBySlug(slug);
  if (!region) notFound();

  const otherRegions = REGIONS.filter((r) => r.slug !== region.slug);
  const regionalProjects = PROJECTS.filter((p) => p.regionKey === region.key);

  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Service Areas', item: '/service-areas' },
    { name: region.title, item: `/service-areas/${region.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Service Areas', href: '/service-areas' },
              { label: region.title },
            ]}
          />
          <span className="sheet-tag">
            <b>AREA</b> Front Range corridor
          </span>
          <h1>{region.title}</h1>
          <p className="lead">{region.overview}</p>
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
            <ButtonLink variant="ghost" href="/service-areas">
              Check ZIP coverage
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container sub-grid-2">
          <div>
            <span className="sheet-tag">
              <b>SPEC</b> Regional roofing considerations
            </span>
            <h2 style={{ marginTop: 16 }}>
              Built for {region.title} weather &amp; codes.
            </h2>
            <ul
              className="m-includes"
              style={{ marginTop: 22, gridTemplateColumns: '1fr' }}
            >
              {region.considerations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 style={{ marginTop: 32, fontSize: '1.2rem' }}>
              Available services in {region.title}
            </h3>
            <div className="doc-list" style={{ marginTop: 14 }}>
              {SERVICE_LIST.map((svc) => (
                <Link
                  key={svc.key}
                  href={`/services/${svc.key}`}
                  style={{
                    fontFamily: 'var(--fm)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--ink)',
                    background: 'var(--sheet)',
                    border: '1px solid var(--rule-strong)',
                    padding: '8px 12px',
                  }}
                >
                  {svc.code} · {svc.title}
                </Link>
              ))}
            </div>
          </div>

          <aside className="sub-card">
            <span className="sheet-tag">
              <b>DISPATCH</b> Municipalities served
            </span>
            <p
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginTop: 16,
                fontWeight: 600,
                color: 'var(--verdigris)',
                fontFamily: 'var(--fm)',
                fontSize: '0.82rem',
              }}
            >
              <IconClock />
              {region.schedulingNote}
            </p>
            <ul className="checklist" style={{ marginTop: 16 }}>
              {region.cities.map((city) => (
                <li
                  key={city}
                  className="row"
                  style={{ gridTemplateColumns: 'auto 1fr' }}
                >
                  <IconPin />
                  <span>{city}, Colorado</span>
                </li>
              ))}
            </ul>
            <div className="m-actions" style={{ marginTop: 18 }}>
              <ButtonLink
                variant="primary"
                block
                href="/free-estimate?intent=inspection"
              >
                Request a Free Estimate
              </ButtonLink>
              <ButtonLink variant="ghost" size="sm" href="/storm-claims">
                Hail &amp; wind claims guide
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>

      {regionalProjects.length > 0 ? (
        <section
          className="section"
          style={{
            background: 'var(--chalk)',
            borderTop: '1px solid var(--rule)',
          }}
          aria-label={`Completed roofs in ${region.title}`}
        >
          <div className="container">
            <div className="section-head">
              <div>
                <span className="sheet-tag">
                  <b>WORK</b> Local case studies
                </span>
                <h2>Completed roofs in {region.title}</h2>
              </div>
              <p className="section-note">
                Illustrative project records from municipalities in this
                corridor.
              </p>
            </div>

            <div className="region-projects-grid">
              {regionalProjects.map((proj) => (
                <Link
                  key={proj.key}
                  href={`/projects/${proj.key}`}
                  className="shingle-card"
                >
                  <div className="shingle-media">
                    <span className="shingle-code-tab">
                      {proj.code} · {proj.cat}
                    </span>
                    <GradedImage
                      src={proj.img}
                      width={1400}
                      height={875}
                      sizes="(max-width: 760px) 100vw, 48vw"
                      alt={proj.alt}
                    />
                  </div>
                  <div className="shingle-cap">
                    <span className="shingle-loc">
                      <IconPin /> {proj.loc} · {proj.materialLabel}
                    </span>
                    <h3>{proj.title}</h3>
                    <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
                      {proj.story}
                    </p>
                    <span
                      style={{
                        fontFamily: 'var(--fm)',
                        fontSize: '0.78rem',
                        color: 'var(--verdigris)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      Open case study <IconArrowUr />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section
        className="section"
        style={{ background: 'var(--chalk-2)', borderTop: '1px solid var(--rule)' }}
        aria-label="Other service corridors"
      >
        <div className="container">
          <div className="section-head">
            <div>
              <span className="sheet-tag">
                <b>+</b> Other corridors
              </span>
              <h2>Surrounding Front Range areas</h2>
            </div>
          </div>
          <div className="testi-grid">
            {otherRegions.map((other) => (
              <Link
                key={other.key}
                href={`/service-areas/${other.slug}`}
                className="testi-sheet"
              >
                <span className="testi-sample-stamp">{other.schedulingNote}</span>
                <h3>{other.title}</h3>
                <p style={{ color: 'var(--ink-muted)', lineHeight: 1.6 }}>
                  {other.citiesSummary}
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
                  Open area brief <IconArrowUr />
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
