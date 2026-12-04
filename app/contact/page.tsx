import CtaSection from '@/components/sections/CtaSection';
import OwnerNoteSection from '@/components/sections/OwnerNoteSection';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import {
  IconAlert,
  IconClock,
  IconMail,
  IconPhone,
  IconPin,
} from '@/components/ui/SummitIcons';
import { SITE_INFO } from '@/data/roofing';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact Summit Roofing Co.',
  description:
    'Contact Summit Roofing Co. in Denver and the Front Range. Request a written estimate, schedule an inspection, or reach our 24/7 storm line.',
  path: '/contact',
});

export default function ContactPage() {
  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: 'Home', item: '/' },
    { name: 'Contact', item: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <span className="sheet-tag">
            <b>S-11</b> Contact &amp; dispatch
          </span>
          <h1>
            Talk directly to an <span className="em-verdigris">estimator.</span>
          </h1>
          <p className="lead">
            No call center scripts. Reach our Denver dispatch directly by
            phone, open the guided estimate intake, or send details below.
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

      <section className="section">
        <div className="container sub-grid-2">
          <div className="sub-card">
            <span className="sheet-tag">
              <b>OFFICE</b> Denver dispatch
            </span>
            <h2 style={{ marginTop: 14, fontSize: '1.55rem' }}>
              Direct contact details
            </h2>
            <ul
              className="f-contact"
              style={{ marginTop: 20, display: 'grid', gap: 16 }}
            >
              <li>
                <IconPhone />
                <div>
                  <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
                  <small>Demonstration dispatch line, Mon-Sat</small>
                </div>
              </li>
              <li>
                <IconMail />
                <div>
                  <a href={`mailto:${SITE_INFO.placeholderEmail}`}>
                    {SITE_INFO.placeholderEmail}
                  </a>
                  <small>Demonstration estimate inbox, 4 business hour reply</small>
                </div>
              </li>
              <li>
                <IconPin />
                <div>
                  {SITE_INFO.location}
                  <small>{SITE_INFO.coordinates}</small>
                </div>
              </li>
              <li>
                <IconClock />
                <div>
                  Mon-Fri 7:00-18:00, Sat 8:00-15:00
                  <small>Core estimates scheduled within {SITE_INFO.dispatchWindow}</small>
                </div>
              </li>
            </ul>
          </div>

          <div className="sub-card tar-card">
            <span className="storm-flag">
              <IconAlert />
              24/7 storm line
            </span>
            <h2 style={{ color: 'var(--chalk-text)', fontSize: '1.55rem' }}>
              Active leak or hail damage?
            </h2>
            <p
              style={{
                color: 'var(--chalk-muted)',
                marginTop: 12,
                lineHeight: 1.65,
              }}
            >
              We dispatch tarping crews around the clock across the Front Range
              and prepare adjuster-standard photo documentation the following
              morning.
            </p>
            <div className="m-actions" style={{ marginTop: 22 }}>
              <ButtonLink
                variant="phone"
                inverse
                href={SITE_INFO.phoneHref}
                icon={<IconPhone />}
              >
                Call {SITE_INFO.phoneDisplay}
              </ButtonLink>
              <ButtonLink variant="ghost" inverse href="/services/storm">
                Storm restoration scope
              </ButtonLink>
              <ButtonLink variant="ghost" inverse href="/storm-claims">
                Storm &amp; hail guide
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
      <OwnerNoteSection />
    </>
  );
}
