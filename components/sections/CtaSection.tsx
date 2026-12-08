import { SITE_INFO } from '@/data/site-shell';
import CtaForm from '@/components/forms/CtaForm';
import { ButtonLink } from '@/components/ui/Button';
import { IconClock, IconPhone } from '@/components/ui/SummitIcons';

export default function CtaSection() {
  return (
    <section
      className="section tar-sheet"
      id="cta"
      aria-labelledby="ctaTitle"
    >
      <div className="container">
        <div className="cta-grid">
          <div>
            <span className="sheet-tag" data-reveal="">
              <b>S-11</b> Inspection request
            </span>
            <h2 id="ctaTitle" data-reveal="" style={{ marginTop: 14 }}>
              Your property deserves better{' '}
              <span className="em-verdigris">protection.</span>
            </h2>
            <p className="lead" data-reveal="" style={{ marginTop: 16 }}>
              From the first walkthrough to the final sign-off, one accountable
              team documents every layer of the work.
            </p>

            <div
              data-reveal=""
              style={{
                marginTop: 24,
                display: 'grid',
                gap: 12,
                fontFamily: 'var(--fm)',
                fontSize: '0.8125rem',
                color: 'var(--chalk-muted)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <IconClock />
                We reply within 4 business hours.
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                <ButtonLink
                  variant="phone"
                  inverse
                  size="sm"
                  href={SITE_INFO.phoneHref}
                  icon={<IconPhone />}
                >
                  24/7 storm line: {SITE_INFO.phoneDisplay}
                </ButtonLink>
              </div>
            </div>
          </div>

          <CtaForm />
        </div>
      </div>
    </section>
  );
}
