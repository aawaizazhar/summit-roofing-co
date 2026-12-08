import CraftSection from '@/components/sections/CraftSection';
import OwnerNoteSection from '@/components/sections/OwnerNoteSection';
import ProofSection from '@/components/sections/ProofSection';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import { IconArrowUr, IconPhone } from '@/components/ui/SummitIcons';
import { SITE_INFO } from '@/data/roofing';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'About Us, Credentials & Crew',
  description:
    'Meet the Denver Front Range field team behind Summit Roofing Co. Review credentials, client feedback, workmanship standards, and owner accountability.',
  path: '/about',
});

export default function AboutPage() {
  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', item: '/' },
    { name: 'About', item: '/about' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'About & Proof' }]} />
          <span className="sheet-tag">
            <b>S-01</b> Company &amp; proof
          </span>
          <h1>
            Honest craft, <span className="em-verdigris">documented</span> layer
            by layer.
          </h1>
          <p className="lead">
            Most roofers ask you to trust what gets covered up. Summit Roofing
            Co. specifies the complete assembly in writing, puts named Colorado
            leads on site, and backs every scope with layered photo records.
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
            <ButtonLink variant="ghost" href="/process">
              See our 5-phase process
            </ButtonLink>
          </div>
        </div>
      </section>

      <CraftSection anatomyHref="/process#anatomy" />
      <ProofSection />

      <section
        className="section"
        aria-label="Field methodology and work sheets"
        style={{ borderTop: '1px solid var(--rule)' }}
      >
        <div className="container">
          <div className="section-head">
            <div>
              <span className="sheet-tag">
                <b>GUIDES</b> Where accountability lives
              </span>
              <h2>Read the standards behind our crews</h2>
            </div>
            <p className="section-note">
              Inspect how every roof is measured before installation, how storm
              claims are documented, and the Front Range builds completed under
              those rules.
            </p>
          </div>

          <div className="testi-grid">
            <div className="testi-sheet">
              <span className="cred-code">S-06 · PROCESS</span>
              <h3>Five-Phase Process &amp; Inspections</h3>
              <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                Follow our consultation, 8-point physical &amp; UAV assessment,
                sample photo report, and daily dry-in protection standards.
              </p>
              <ButtonLink
                variant="ghost"
                size="sm"
                href="/process"
                icon={<IconArrowUr />}
              >
                Open process sheet
              </ButtonLink>
            </div>

            <div className="testi-sheet">
              <span className="cred-code">S-04B · CLAIMS</span>
              <h3>Storm Damage &amp; Hail Claims Guide</h3>
              <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                Learn how test squares, soft-metal collateral, and Colorado
                eave-barrier codes protect homeowners before an adjuster arrives.
              </p>
              <ButtonLink
                variant="ghost"
                size="sm"
                href="/storm-claims"
                icon={<IconArrowUr />}
              >
                Read storm guide
              </ButtonLink>
            </div>

            <div className="testi-sheet">
              <span className="cred-code">S-05 · PORTFOLIO</span>
              <h3>Colorado Front Range Case Studies</h3>
              <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                Browse documented residential, commercial, and hail restoration
                projects from Evergreen and Wash Park to Boulder and Fort Collins.
              </p>
              <ButtonLink
                variant="ghost"
                size="sm"
                href="/projects"
                icon={<IconArrowUr />}
              >
                View completed work
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <OwnerNoteSection />
    </>
  );
}
