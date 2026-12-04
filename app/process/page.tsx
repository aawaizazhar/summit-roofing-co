import AnatomySection from '@/components/sections/AnatomySection';
import CtaSection from '@/components/sections/CtaSection';
import ProcessSection from '@/components/sections/ProcessSection';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import GradedImage from '@/components/ui/GradedImage';
import SampleReportTriggerButton from '@/components/ui/SampleReportTriggerButton';
import {
  INSPECTION_STANDARDS,
  SAMPLE_REPORT_META,
  SAMPLE_REPORT_PHOTOS,
  SAMPLE_REPORT_ROWS,
  SITE_PROTECTION_RULES,
} from '@/data/roofing';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Roofing Process & Inspection Standards',
  description:
    'Follow Summit Roofing Co. five-phase roofing workflow, eight-point physical and UAV inspection protocol, sample report findings, and daily job-site protection standards.',
  path: '/process',
});

export default function ProcessPage() {
  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Process & Inspection', item: '/process' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Process & Inspection' }]} />
          <span className="sheet-tag">
            <b>S-06</b> Process &amp; inspection standards
          </span>
          <h1>
            Every layer <span className="em-verdigris">measured</span> before it
            disappears.
          </h1>
          <p className="lead">
            A dependable roof starts with documentation, not a guess from the
            curb. Explore how our five phases produce five written records, from
            attic probe and UAV survey to daily photo logs and final sign-off.
          </p>
          <div className="page-hero-actions">
            <ButtonLink
              variant="primary"
              href="/free-estimate?intent=inspection"
            >
              Schedule an inspection
            </ButtonLink>
            <ButtonLink variant="ghost" href="/storm-claims">
              Storm &amp; hail guide
            </ButtonLink>
            <ButtonLink variant="ghost" href="/materials">
              Compare material systems
            </ButtonLink>
          </div>
        </div>
      </section>

      <ProcessSection />

      <section
        className="section"
        id="standards"
        style={{
          background: 'var(--chalk-2)',
          borderBlock: '1px solid var(--rule)',
        }}
        aria-labelledby="standardsTitle"
      >
        <div className="container">
          <div className="section-head">
            <div>
              <span className="sheet-tag">
                <b>INSP</b> Field inspection protocol
              </span>
              <h2 id="standardsTitle">
                Eight-point roof &amp; attic inspection standards
              </h2>
            </div>
            <p className="section-note">
              Every inspection pairs physical elevation checks with attic
              moisture probing and high-resolution UAV imagery, delivered as a
              readable written report.
            </p>
          </div>

          <div className="standards-grid">
            {INSPECTION_STANDARDS.map((item) => (
              <article className="sub-card standard-card" key={item.code}>
                <span className="cred-code">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <div className="standard-deliverable">
                  <em>Documented record</em>
                  <strong>{item.deliverable}</strong>
                </div>
              </article>
            ))}
          </div>

          <div className="sub-grid-2" style={{ marginTop: 32 }}>
            <div className="sub-card">
              <span className="sheet-tag">
                <b>FORMAT</b> Sample report findings
              </span>
              <h3 style={{ marginTop: 14, fontSize: '1.3rem' }}>
                {SAMPLE_REPORT_META.property}
              </h3>
              <p
                style={{
                  marginTop: 6,
                  fontFamily: 'var(--fm)',
                  fontSize: '0.78rem',
                  color: 'var(--ink-muted)',
                }}
              >
                {SAMPLE_REPORT_META.date} · Inspector:{' '}
                {SAMPLE_REPORT_META.inspector}
              </p>

              <div className="checklist" style={{ marginTop: 18 }}>
                {SAMPLE_REPORT_ROWS.map((row) => {
                  const statusClass =
                    row.status === 'Good'
                      ? 'good'
                      : row.status === 'Monitor'
                        ? 'monitor'
                        : 'repair';
                  return (
                    <div className="row" key={row.label}>
                      <span>{row.label}</span>
                      <span className={`status ${statusClass}`}>
                        {row.status}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="m-note" style={{ marginTop: 14 }}>
                {SAMPLE_REPORT_META.summaryNote}
              </p>

              <div className="m-actions" style={{ marginTop: 18 }}>
                <SampleReportTriggerButton />
                <ButtonLink variant="ghost" size="sm" href="/services/inspections">
                  Inspection scope sheet
                </ButtonLink>
              </div>
            </div>

            <div>
              <span className="sheet-tag">
                <b>PLATES</b> Standard elevation photo log
              </span>
              <div className="report-photos" style={{ marginTop: 14 }}>
                {SAMPLE_REPORT_PHOTOS.map((photo) => {
                  const statusClass =
                    photo.status === 'Good'
                      ? 'good'
                      : photo.status === 'Monitor'
                        ? 'monitor'
                        : 'repair';
                  return (
                    <figure className="report-photo-card" key={photo.code}>
                      <div className="report-photo-media">
                        <GradedImage
                          src={photo.img}
                          alt={photo.alt}
                          fill
                          sizes="(max-width: 720px) 100vw, 320px"
                        />
                      </div>
                      <figcaption className="report-photo-cap">
                        <div className="report-photo-head">
                          <span>{photo.code}</span>
                          <span className={`status ${statusClass}`}>
                            {photo.status}
                          </span>
                        </div>
                        <p>{photo.label}</p>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnatomySection />

      <section className="section" id="protection" aria-labelledby="protTitle">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="sheet-tag">
                <b>SITE</b> Job-site rules
              </span>
              <h2 id="protTitle">
                Daily protection, dry-in discipline &amp; cleanup
              </h2>
            </div>
            <p className="section-note">
              Written safeguards enforced by the site superintendent on every
              residential and commercial install.
            </p>
          </div>

          <div className="standards-grid">
            {SITE_PROTECTION_RULES.map((rule) => (
              <article className="sub-card standard-card" key={rule.code}>
                <span className="cred-code">{rule.code}</span>
                <h3>{rule.title}</h3>
                <p>{rule.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
