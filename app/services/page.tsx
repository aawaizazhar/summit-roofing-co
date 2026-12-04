import CtaSection from '@/components/sections/CtaSection';
import ServicesSection from '@/components/sections/ServicesSection';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import { IconArrowUr, IconPhone } from '@/components/ui/SummitIcons';
import { SITE_INFO } from '@/data/roofing';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Roofing Services',
  description:
    'Residential roofing, commercial TPO & EPDM, full roof replacements, precision leak repairs, drone inspections, and 24/7 storm damage restoration across Denver.',
  path: '/services',
});

export default function ServicesPage() {
  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Services', item: '/services' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <section className="page-hero tar-sheet">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Services' }]} />
          <span className="sheet-tag">
            <b>S-04</b> Services index
          </span>
          <h1>
            Six ways we take{' '}
            <span className="em-verdigris">responsibility.</span>
          </h1>
          <p className="lead">
            Select any service below to open its full specification sheet,
            included documentation, timelines, and material options.
          </p>
          <div className="page-hero-actions">
            <ButtonLink variant="primary" href="/free-estimate">
              Request a Free Estimate
            </ButtonLink>
            <ButtonLink
              variant="phone"
              inverse
              href={SITE_INFO.phoneHref}
              icon={<IconPhone />}
            >
              24/7 storm line: {SITE_INFO.phoneDisplay}
            </ButtonLink>
            <ButtonLink variant="ghost" inverse href="/materials">
              Compare material systems
            </ButtonLink>
          </div>
        </div>
      </section>

      <ServicesSection directLinks />

      <section
        className="section"
        style={{ background: 'var(--chalk-2)', borderTop: '1px solid var(--rule)' }}
        aria-label="Inspection process and storm claim guides"
      >
        <div className="container">
          <div className="section-head">
            <div>
              <span className="sheet-tag">
                <b>GUIDES</b> Standards &amp; storm claims
              </span>
              <h2>Supporting technical sheets</h2>
            </div>
            <p className="section-note">
              Every service follows our five-phase field discipline and
              adjuster-grade documentation format.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="sub-card">
              <span className="cred-code">S-06 · PROCESS &amp; INSPECTIONS</span>
              <h3 style={{ marginTop: 8, fontSize: '1.35rem' }}>
                Five-Phase Process &amp; 8-Point Standards
              </h3>
              <p style={{ marginTop: 8, color: 'var(--ink-muted)', lineHeight: 1.6 }}>
                Review how we audit attics and roof layers before tear-off, see
                the interactive six-layer schematic, and inspect our daily
                weather dry-in safeguards.
              </p>
              <div className="m-actions" style={{ marginTop: 18 }}>
                <ButtonLink
                  variant="ghost"
                  size="sm"
                  href="/process"
                  icon={<IconArrowUr />}
                >
                  Open process sheet
                </ButtonLink>
              </div>
            </div>

            <div className="sub-card tar-card">
              <span className="storm-flag">
                <i aria-hidden="true" />
                S-04B · Front Range hail &amp; wind
              </span>
              <h3 style={{ color: 'var(--chalk-text)', fontSize: '1.35rem' }}>
                Storm Damage &amp; Insurance Claims Guide
              </h3>
              <p
                style={{
                  marginTop: 8,
                  color: 'var(--chalk-muted)',
                  lineHeight: 1.6,
                }}
              >
                See our four-stage response from Hour-0 tarping through forensic
                test-square mapping, adjuster walkthroughs, and UL 2218 Class 4
                impact upgrades.
              </p>
              <div className="m-actions" style={{ marginTop: 18 }}>
                <ButtonLink
                  variant="ghost"
                  inverse
                  size="sm"
                  href="/storm-claims"
                  icon={<IconArrowUr />}
                >
                  Open storm guide
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
