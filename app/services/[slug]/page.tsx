import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CtaSection from '@/components/sections/CtaSection';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import GradedImage from '@/components/ui/GradedImage';
import { IconArrowUr, IconPhone } from '@/components/ui/SummitIcons';
import { PROJECTS, SERVICE_LIST, SERVICES, SITE_INFO } from '@/data/roofing';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import type { ServiceSlug } from '@/types/roofing';

export function generateStaticParams() {
  return SERVICE_LIST.map((svc) => ({ slug: svc.key }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const svc = SERVICES[slug as ServiceSlug];
  if (!svc) {
    return buildPageMetadata({
      title: 'Service Not Found',
      description: 'Requested roofing service sheet was not found.',
      path: `/services/${slug}`,
    });
  }
  return buildPageMetadata({
    title: svc.title,
    description: svc.desc,
    path: `/services/${svc.key}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = SERVICES[slug as ServiceSlug];
  if (!svc) notFound();

  const otherServices = SERVICE_LIST.filter((s) => s.key !== svc.key);
  const relatedProjects = PROJECTS.filter(
    (p) => svc.filter === 'all' || p.catKey === svc.filter,
  ).slice(0, 3);

  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Services', item: '/services' },
    { name: svc.title, item: `/services/${svc.key}` },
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
              { label: 'Services', href: '/services' },
              { label: svc.title },
            ]}
          />
          <span className="sheet-tag">
            <b>{svc.code}</b> Service specification
          </span>
          <h1>{svc.title}</h1>
          <p className="lead">{svc.desc}</p>
          <div className="page-hero-actions">
            <ButtonLink
              variant="primary"
              href={`/free-estimate?service=${svc.key}`}
            >
              Request a Free Estimate
            </ButtonLink>
            {svc.key === 'storm' ? (
              <ButtonLink
                variant="phone"
                href={SITE_INFO.phoneHref}
                icon={<IconPhone />}
              >
                Call 24/7 storm line
              </ButtonLink>
            ) : null}
            <ButtonLink variant="ghost" href="/projects">
              See related work
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container sub-grid-2">
          <div>
            <div className="sub-media-hero">
              <GradedImage
                src={svc.img}
                width={svc.width}
                height={svc.height}
                sizes="(max-width: 1080px) 100vw, 58vw"
                priority
                alt={svc.alt}
              />
            </div>

            <h2 style={{ fontSize: '1.55rem', marginTop: 32 }}>
              What&apos;s included in every scope
            </h2>
            <ul className="m-includes" style={{ marginTop: 18 }}>
              {svc.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            {svc.key === 'storm' ? (
              <div className="sub-card tar-card" style={{ marginTop: 30 }}>
                <span className="storm-flag">
                  <i aria-hidden="true" />
                  Insurance &amp; claim workflow
                </span>
                <h3 style={{ color: 'var(--chalk-text)', fontSize: '1.3rem' }}>
                  Three steps from emergency tarp to final sign-off.
                </h3>
                <ol
                  className="storm-steps"
                  aria-label="How insurance claims work with us"
                  style={{ marginTop: 14 }}
                >
                  <li>
                    <b>01</b>
                    <span>
                      We document the damage with dated photos and hail mapping,
                      ready for your adjuster.
                    </span>
                  </li>
                  <li>
                    <b>02</b>
                    <span>
                      We meet your adjuster on site and walk the scope together,
                      line by line.
                    </span>
                  </li>
                  <li>
                    <b>03</b>
                    <span>
                      We manage the rebuild to final sign-off and deliver the
                      warranty packet.
                    </span>
                  </li>
                </ol>
              </div>
            ) : null}
          </div>

          <aside className="sub-card">
            <span className="sheet-tag">
              <b>SPEC</b> {svc.code} Summary
            </span>
            <dl className="m-specs" style={{ marginTop: 20, gridTemplateColumns: '1fr' }}>
              <div>
                <dt>Typical timeline</dt>
                <dd>{svc.timeline}</dd>
              </div>
              <div>
                <dt>Materials &amp; systems</dt>
                <dd>{svc.materials}</dd>
              </div>
            </dl>
            <p className="m-note" style={{ marginTop: 16 }}>
              Every project receives a written fixed scope, daily layer
              photography, and a complete warranty packet upon sign-off.
            </p>
            <div className="m-actions" style={{ marginTop: 20 }}>
              <ButtonLink
                variant="primary"
                block
                href={`/free-estimate?service=${svc.key}`}
              >
                Request a Free Estimate
              </ButtonLink>
              {svc.key === 'storm' ? (
                <ButtonLink variant="ghost" size="sm" href="/storm-claims">
                  Storm claims guide
                </ButtonLink>
              ) : null}
              <ButtonLink
                variant="ghost"
                size="sm"
                href={svc.key === 'inspections' ? '/process#standards' : '/process'}
              >
                {svc.key === 'inspections' ? '8-point standards' : '5-phase process'}
              </ButtonLink>
              <ButtonLink variant="ghost" size="sm" href="/services">
                All six services
              </ButtonLink>
            </div>

            {relatedProjects.length > 0 ? (
              <div
                style={{
                  marginTop: 28,
                  borderTop: '1px solid var(--rule)',
                  paddingTop: 20,
                }}
              >
                <span className="sheet-tag">
                  <b>REF</b> Related work
                </span>
                <ul style={{ display: 'grid', gap: 10, marginTop: 14 }}>
                  {relatedProjects.map((proj) => (
                    <li
                      key={proj.key}
                      style={{
                        borderBottom: '1px solid var(--rule)',
                        paddingBottom: 10,
                      }}
                    >
                      <Link
                        href={`/projects/${proj.key}`}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontFamily: 'var(--fm)',
                          fontSize: '0.82rem',
                          color: 'var(--verdigris)',
                        }}
                      >
                        <span>
                          {proj.code} · {proj.title}
                        </span>
                        <IconArrowUr />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      <section
        className="section"
        style={{ background: 'var(--chalk-2)', borderTop: '1px solid var(--rule)' }}
        aria-label="Other roofing services"
      >
        <div className="container">
          <div className="section-head">
            <div>
              <span className="sheet-tag">
                <b>+</b> More services
              </span>
              <h2>Explore other roofing scopes</h2>
            </div>
          </div>
          <div className="testi-grid">
            {otherServices.slice(0, 3).map((other) => (
              <Link
                key={other.key}
                href={`/services/${other.key}`}
                className="testi-sheet"
              >
                <span
                  style={{
                    fontFamily: 'var(--fm)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--copper-ink)',
                  }}
                >
                  {other.code}
                </span>
                <h3>{other.title}</h3>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
                  {other.shortDesc}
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
                  Open sheet <IconArrowUr />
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
