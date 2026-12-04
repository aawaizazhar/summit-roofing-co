import EstimateFlow from '@/components/forms/EstimateFlow';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import { IconClock, IconPhone, IconShield } from '@/components/ui/SummitIcons';
import { SITE_INFO } from '@/data/roofing';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Request a Free Estimate',
  description:
    'Request a written, line-item roofing estimate or multi-point roof inspection across Denver and the Colorado Front Range.',
  path: '/free-estimate',
});

export default async function FreeEstimatePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const rawParams = await searchParams;
  const initialParams: Record<string, string> = {};
  for (const [k, v] of Object.entries(rawParams)) {
    if (typeof v === 'string') initialParams[k] = v;
    else if (Array.isArray(v) && typeof v[0] === 'string')
      initialParams[k] = v[0];
  }

  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Free Estimate', item: '/free-estimate' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Free Estimate' }]} />
          <span className="sheet-tag">
            <b>EST</b> Written fixed scope
          </span>
          <h1>
            Request a <span className="em-verdigris">free estimate.</span>
          </h1>
          <p className="lead">
            Tell us about your roof, attach optional photos for reference, and
            prepare a complete scope enquiry for our Denver estimating team.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container sub-grid-2">
          <div className="sub-card" style={{ padding: 0 }}>
            <EstimateFlow initialParams={initialParams} standalone />
          </div>

          <aside style={{ display: 'grid', gap: 22 }}>
            <div className="sub-card">
              <span className="sheet-tag">
                <b>01</b> What happens next
              </span>
              <ul className="checklist" style={{ marginTop: 18 }}>
                <li className="row" style={{ gridTemplateColumns: 'auto 1fr' }}>
                  <IconClock />
                  <span>Response within 4 business hours</span>
                </li>
                <li className="row" style={{ gridTemplateColumns: 'auto 1fr' }}>
                  <IconShield />
                  <span>On-site inspection &amp; photo documentation</span>
                </li>
              </ul>
              <p
                style={{
                  marginTop: 14,
                  color: 'var(--ink-muted)',
                  lineHeight: 1.6,
                }}
              >
                Every estimate results in a line-item, fixed-price proposal
                showing materials, flashing details, ventilation plan, and
                written warranty terms.
              </p>
              <div style={{ marginTop: 18 }}>
                <ButtonLink variant="ghost" size="sm" href="/faqs">
                  Read estimate &amp; pricing FAQs
                </ButtonLink>
              </div>
            </div>

            <div className="sub-card tar-card">
              <span className="storm-flag">
                <i aria-hidden="true" />
                24/7 storm line
              </span>
              <h2 style={{ color: 'var(--chalk-text)', fontSize: '1.35rem' }}>
                Need emergency tarping?
              </h2>
              <p
                style={{
                  color: 'var(--chalk-muted)',
                  marginTop: 10,
                  lineHeight: 1.6,
                }}
              >
                If water is actively entering the building, call us directly for
                rapid temporary protection.
              </p>
              <div style={{ marginTop: 18 }}>
                <ButtonLink
                  variant="phone"
                  inverse
                  block
                  href={SITE_INFO.phoneHref}
                  icon={<IconPhone />}
                >
                  Call {SITE_INFO.phoneDisplay}
                </ButtonLink>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
