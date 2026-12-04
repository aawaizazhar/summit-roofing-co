import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CtaSection from '@/components/sections/CtaSection';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import GradedImage from '@/components/ui/GradedImage';
import { IconArrowUr, IconPin } from '@/components/ui/SummitIcons';
import { PROJECTS, REGIONS, SERVICES } from '@/data/roofing';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return PROJECTS.map((proj) => ({ slug: proj.key }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.key === slug);
  if (!project) {
    return buildPageMetadata({
      title: 'Project Not Found',
      description: 'Requested project case study was not found.',
      path: `/projects/${slug}`,
    });
  }
  return buildPageMetadata({
    title: project.title,
    description: project.story,
    path: `/projects/${project.key}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.key === slug);
  if (idx === -1) notFound();

  const proj = PROJECTS[idx];
  const prevProj = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProj = PROJECTS[(idx + 1) % PROJECTS.length];
  const serviceInfo = SERVICES[proj.service];
  const regionInfo = REGIONS.find((r) => r.key === proj.regionKey);

  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Projects', item: '/projects' },
    { name: proj.title, item: `/projects/${proj.key}` },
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
              { label: 'Projects', href: '/projects' },
              { label: proj.title },
            ]}
          />
          <span className="sheet-tag">
            <b>{proj.code}</b> {proj.cat}
          </span>
          <h1>{proj.title}</h1>
          <p className="shingle-loc" style={{ marginTop: 14 }}>
            <IconPin /> {proj.loc} · {proj.materialLabel}
          </p>
          <p className="lead" style={{ marginTop: 14 }}>
            {proj.story}
          </p>
          <div className="page-hero-actions">
            <ButtonLink
              variant="primary"
              href={`/free-estimate?service=${proj.service}`}
            >
              Request a Free Estimate
            </ButtonLink>
            <ButtonLink variant="ghost" href="/projects">
              All project sheets
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container sub-grid-2">
          <div>
            <div className="sub-media-hero">
              <GradedImage
                src={proj.img}
                width={1400}
                height={875}
                sizes="(max-width: 1080px) 100vw, 58vw"
                priority
                alt={proj.alt}
              />
            </div>

            <h2 style={{ fontSize: '1.35rem', marginTop: 32 }}>
              Before / After documentation
            </h2>
            <div className="ba-grid" style={{ marginTop: 14 }}>
              <figure className="ba-card">
                <div className="ba-media">
                  <GradedImage
                    src={proj.beforeImg}
                    alt={proj.beforeAlt}
                    fill
                    sizes="(max-width: 720px) 100vw, 420px"
                  />
                  <span className="ba-badge">Before</span>
                </div>
                <figcaption className="ba-cap">{proj.beforeCaption}</figcaption>
              </figure>
              <figure className="ba-card">
                <div className="ba-media">
                  <GradedImage
                    src={proj.img}
                    alt={proj.alt}
                    fill
                    sizes="(max-width: 720px) 100vw, 420px"
                  />
                  <span className="ba-badge after">After</span>
                </div>
                <figcaption className="ba-cap">{proj.afterCaption}</figcaption>
              </figure>
            </div>

            <h2 style={{ fontSize: '1.35rem', marginTop: 32 }}>
              Documents delivered
            </h2>
            <div className="doc-list" style={{ marginTop: 12 }}>
              {proj.docs.map((doc) => (
                <span key={doc}>{doc}</span>
              ))}
            </div>
          </div>

          <aside className="sub-card">
            <span className="sheet-tag">
              <b>SPEC</b> {proj.code}
            </span>
            <dl className="m-specs" style={{ marginTop: 20 }}>
              <div>
                <dt>Location</dt>
                <dd>{proj.loc}</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>{proj.scope}</dd>
              </div>
              <div>
                <dt>Materials</dt>
                <dd>{proj.materials}</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>{proj.timeline}</dd>
              </div>
              <div>
                <dt>Cost</dt>
                <dd className="mono-num">{proj.cost}</dd>
              </div>
            </dl>
            <p className="m-note" style={{ marginTop: 14 }}>
              Demonstration project sheet. Specs, timelines, and cost ranges
              reflect illustrative Front Range benchmarks.
            </p>
            <div className="m-actions" style={{ marginTop: 18 }}>
              <ButtonLink
                variant="primary"
                block
                href={`/free-estimate?service=${proj.service}`}
              >
                Request a Free Estimate
              </ButtonLink>
            </div>

            <div
              style={{
                marginTop: 24,
                borderTop: '1px solid var(--rule)',
                paddingTop: 18,
              }}
            >
              <span className="sheet-tag">
                <b>LINKS</b> Related specifications
              </span>
              <ul style={{ display: 'grid', gap: 10, marginTop: 14 }}>
                {serviceInfo ? (
                  <li
                    style={{
                      borderBottom: '1px solid var(--rule)',
                      paddingBottom: 10,
                    }}
                  >
                    <Link
                      href={`/services/${serviceInfo.key}`}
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
                        {serviceInfo.code} · {serviceInfo.title}
                      </span>
                      <IconArrowUr />
                    </Link>
                  </li>
                ) : null}
                {regionInfo ? (
                  <li
                    style={{
                      borderBottom: '1px solid var(--rule)',
                      paddingBottom: 10,
                    }}
                  >
                    <Link
                      href={`/service-areas/${regionInfo.slug}`}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontFamily: 'var(--fm)',
                        fontSize: '0.82rem',
                        color: 'var(--verdigris)',
                      }}
                    >
                      <span>Corridor · {regionInfo.title}</span>
                      <IconArrowUr />
                    </Link>
                  </li>
                ) : null}
                <li
                  style={{
                    borderBottom: '1px solid var(--rule)',
                    paddingBottom: 10,
                  }}
                >
                  <Link
                    href="/process"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontFamily: 'var(--fm)',
                      fontSize: '0.82rem',
                      color: 'var(--verdigris)',
                    }}
                  >
                    <span>S-06 · 5-Phase Process &amp; Standards</span>
                    <IconArrowUr />
                  </Link>
                </li>
                <li>
                  <Link
                    href={proj.service === 'storm' ? '/storm-claims' : '/materials'}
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
                      {proj.service === 'storm'
                        ? 'S-04B · Storm Claims Guide'
                        : 'S-07 · Material Specifications'}
                    </span>
                    <IconArrowUr />
                  </Link>
                </li>
              </ul>
            </div>

            <div
              className="m-actions"
              style={{
                borderTop: '1px solid var(--rule)',
                paddingTop: 18,
                marginTop: 22,
                justifyContent: 'space-between',
              }}
            >
              <ButtonLink
                variant="secondary"
                size="sm"
                href={`/projects/${prevProj.key}`}
              >
                Prev: {prevProj.code}
              </ButtonLink>
              <span
                style={{
                  fontFamily: 'var(--fm)',
                  fontSize: '0.78rem',
                  color: 'var(--ink-muted)',
                }}
              >
                0{idx + 1} / 0{PROJECTS.length}
              </span>
              <ButtonLink
                variant="secondary"
                size="sm"
                href={`/projects/${nextProj.key}`}
              >
                Next: {nextProj.code}
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
