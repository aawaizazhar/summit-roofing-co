import CtaSection from '@/components/sections/CtaSection';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import GradedImage from '@/components/ui/GradedImage';
import { IconArrowUr, IconPhone, IconPin } from '@/components/ui/SummitIcons';
import {
  HAIL_ASSESSMENT_CHECKLIST,
  PROJECTS,
  SITE_INFO,
  STORM_CLAIM_STAGES,
} from '@/data/roofing';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Storm Damage & Hail Claims Guide',
  description:
    'Navigate Denver and Front Range hail and wind claims with 24/7 dry-in protection, directional test-square evidence, adjuster walkthroughs, and Class 4 upgrades.',
  path: '/storm-claims',
});

export default function StormClaimsPage() {
  const birchwoodProject = PROJECTS.find((p) => p.key === 'birchwood');
  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Storm & Hail Claims', item: '/storm-claims' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <section className="page-hero tar-sheet">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Storm Claims Guide' }]} />
          <span className="sheet-tag">
            <b>S-04B</b> Storm &amp; hail guide
          </span>
          <h1>
            Forensic proof before the{' '}
            <span className="em-verdigris">adjuster arrives.</span>
          </h1>
          <p className="lead">
            Front Range hailstorms bring out guesswork and high-pressure pitches.
            Our approach starts with dated test-square evidence, code-accurate
            scoping, and calm guidance from emergency tarp to final sign-off.
          </p>
          <div className="page-hero-actions">
            <ButtonLink variant="primary" href="/free-estimate?intent=storm">
              Schedule storm inspection
            </ButtonLink>
            <ButtonLink
              variant="phone"
              inverse
              href={SITE_INFO.phoneHref}
              icon={<IconPhone />}
            >
              24/7 storm line: {SITE_INFO.phoneDisplay}
            </ButtonLink>
            <ButtonLink variant="ghost" inverse href="/services/storm">
              Storm restoration scope
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section" id="workflow" aria-labelledby="workflowTitle">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="sheet-tag">
                <b>CLAIM</b> Hour 0 to closeout
              </span>
              <h2 id="workflowTitle">
                Four stages from dry-in to depreciation release
              </h2>
            </div>
            <p className="section-note">
              One crew and one estimator oversee tarping, forensic photo intake,
              adjuster coordination, and code-compliant reconstruction.
            </p>
          </div>

          <div className="standards-grid">
            {STORM_CLAIM_STAGES.map((stage) => (
              <article className="sub-card standard-card" key={stage.step}>
                <div className="cred-top">
                  <span className="phase-num" style={{ fontSize: '1.75rem' }}>
                    {stage.step}
                  </span>
                  <span className="phase-dur">{stage.timing}</span>
                </div>
                <h3>{stage.title}</h3>
                <p>{stage.summary}</p>
                <div className="standard-deliverable">
                  <em>Claim packet output</em>
                  <strong>{stage.documentation}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section"
        id="hail-checklist"
        style={{
          background: 'var(--chalk-2)',
          borderBlock: '1px solid var(--rule)',
        }}
        aria-labelledby="hailChecklistTitle"
      >
        <div className="container">
          <div className="section-head">
            <div>
              <span className="sheet-tag">
                <b>FORENSIC</b> Adjuster evidence
              </span>
              <h2 id="hailChecklistTitle">
                What our storm inspection documents
              </h2>
            </div>
            <p className="section-note">
              Carriers look for objective directional evidence and published
              municipal building codes, not vague storm labels.
            </p>
          </div>

          <div className="cmp-wrap">
            <table className="cmp-table">
              <caption className="sr-only">
                Front Range storm damage documentation checklist comparing field
                evidence against carrier adjuster standards
              </caption>
              <thead>
                <tr>
                  <th scope="col">Elevation / Code Area</th>
                  <th scope="col">Field Inspection Evidence</th>
                  <th scope="col">Carrier Adjuster Standard</th>
                </tr>
              </thead>
              <tbody>
                {HAIL_ASSESSMENT_CHECKLIST.map((row) => (
                  <tr key={row.category}>
                    <td>
                      <span className="cmp-code">{row.category}</span>
                      <strong>{row.title}</strong>
                    </td>
                    <td>{row.inspectionNote}</td>
                    <td className="mono-num" style={{ fontSize: '0.82rem' }}>
                      {row.adjusterStandard}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" id="class-4" aria-labelledby="class4Title">
        <div className="container sub-grid-2">
          <div className="sub-card">
            <span className="sheet-tag">
              <b>UL 2218</b> Class 4 resilience
            </span>
            <h2 id="class4Title" style={{ marginTop: 14, fontSize: '1.55rem' }}>
              Upgrading to Class 4 impact resistance after hail
            </h2>
            <p style={{ marginTop: 12, color: 'var(--ink-muted)', lineHeight: 1.65 }}>
              Standard 3-tab and builder-grade laminated shingles often crack
              during spring and summer Colorado hailstorms. Upgrading to UL 2218
              Class 4 impact-resistant architectural shingles or 24-gauge
              standing seam metal lowers repeat damage risk and often qualifies
              homeowners for annual policy credits.
            </p>
            <ul className="m-includes" style={{ marginTop: 18, gridTemplateColumns: '1fr' }}>
              <li>
                SBS rubber-modified asphalt shingles resist cracking across cold
                Denver mornings
              </li>
              <li>
                Signed UL 2218 manufacturer certification prepared directly for
                your insurance agent
              </li>
              <li>
                Mandatory eave ice-and-water barrier and drip edge metal verified
                at municipal mid-roof inspection
              </li>
            </ul>
            <div className="m-actions" style={{ marginTop: 22 }}>
              <ButtonLink variant="primary" href="/free-estimate?intent=storm">
                Book hail inspection
              </ButtonLink>
              <ButtonLink variant="ghost" href="/materials">
                Compare material classes
              </ButtonLink>
              <ButtonLink variant="ghost" href="/process">
                Full inspection standards
              </ButtonLink>
            </div>
          </div>

          {birchwoodProject ? (
            <article className="shingle-card">
              <div className="shingle-media">
                <span className="shingle-code-tab">
                  {birchwoodProject.code} · {birchwoodProject.cat}
                </span>
                <GradedImage
                  src={birchwoodProject.img}
                  width={1400}
                  height={875}
                  sizes="(max-width: 960px) 100vw, 440px"
                  alt={birchwoodProject.alt}
                />
              </div>
              <div className="shingle-cap">
                <span className="shingle-loc">
                  <IconPin /> {birchwoodProject.loc} ·{' '}
                  {birchwoodProject.materialLabel}
                </span>
                <h3>{birchwoodProject.title}</h3>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
                  {birchwoodProject.story}
                </p>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    gap: 12,
                    marginTop: 8,
                    paddingTop: 12,
                    borderTop: '1px solid var(--rule)',
                  }}
                >
                  <span className="mono-num" style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                    Timeline: {birchwoodProject.timeline}
                  </span>
                  <ButtonLink
                    variant="ghost"
                    size="sm"
                    href={`/projects/${birchwoodProject.key}`}
                    icon={<IconArrowUr />}
                  >
                    Open case study
                  </ButtonLink>
                </div>
              </div>
            </article>
          ) : null}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
