import CtaSection from '@/components/sections/CtaSection';
import MaterialsSection from '@/components/sections/MaterialsSection';
import PricingSection from '@/components/sections/PricingSection';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import { IconArrowUr } from '@/components/ui/SummitIcons';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Roofing Materials & Pricing',
  description:
    'Compare architectural shingles, standing seam metal, natural slate, clay & concrete tile, and TPO/EPDM flat-roof systems with installed Denver cost ranges.',
  path: '/materials',
});

export default function MaterialsPage() {
  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Materials & Pricing', item: '/materials' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Materials & Pricing' }]} />
          <span className="sheet-tag">
            <b>S-07</b> Material samples &amp; pricing
          </span>
          <h1>
            Choose the <span className="em-verdigris">system</span>, not the
            brochure.
          </h1>
          <p className="lead">
            Every roofing material behaves differently under Colorado sun, hail,
            wind uplift, and freeze-thaw cycles. Inspect sample sheets, weights,
            wind ratings, and installed pricing bands side by side.
          </p>
          <div className="page-hero-actions">
            <ButtonLink variant="primary" href="/free-estimate">
              Request a Free Estimate
            </ButtonLink>
            <ButtonLink variant="ghost" href="/process#anatomy">
              Inspect 6 roof layers
            </ButtonLink>
            <ButtonLink variant="ghost" href="/storm-claims#class-4">
              Class 4 hail guidance
            </ButtonLink>
          </div>
        </div>
      </section>

      <MaterialsSection directLinks />
      <PricingSection />

      <section
        className="section"
        style={{
          background: 'var(--chalk-2)',
          borderTop: '1px solid var(--rule)',
        }}
        aria-label="Related assembly and project resources"
      >
        <div className="container">
          <div className="craft-ledger" style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>
            <div>
              <span className="sheet-tag">
                <b>NEXT</b> Assembly &amp; completed roofs
              </span>
              <h2 style={{ marginTop: 12, fontSize: '1.55rem' }}>
                See these systems built in the field
              </h2>
            </div>
            <div className="m-actions">
              <ButtonLink
                variant="ghost"
                href="/process#anatomy"
                icon={<IconArrowUr />}
              >
                6-layer roof anatomy
              </ButtonLink>
              <ButtonLink
                variant="ghost"
                href="/projects"
                icon={<IconArrowUr />}
              >
                Completed Front Range builds
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
