import { ANATOMY_LAYERS } from '@/data/roofing';
import { SITE_INFO } from '@/data/site-shell';
import HeroInteractiveStage from '@/components/sections/HeroInteractiveStage';
import EstimateSheetButtonLink from '@/components/ui/EstimateSheetButtonLink';
import GradedImage from '@/components/ui/GradedImage';

const MOBILE_CALLOUT_LEGEND = [
  { key: 'ridge', code: 'D-01 / L-05', title: 'Ridge vent' },
  { key: 'ice', code: 'D-02 / L-03', title: 'Ice & water shield' },
  { key: 'flashing', code: 'D-03 / L-04', title: 'Flashing' },
  { key: 'vent', code: 'D-04 / L-06', title: 'Intake ventilation' },
].map((item) => ({
  ...item,
  fullNote: ANATOMY_LAYERS.find((l) => l.key === item.key)?.spec ?? '',
}));

export default function HeroSection() {
  return (
    <section
      className="hero"
      id="top"
      aria-label="Summit Roofing Co. architectural inspection folio"
    >
      <div className="container">
        <div className="hero-sheet-header">
          <span>
            <b>S-00</b> Roof Report · Elevation &amp; Scope Folio
          </span>
          <span>Pitch Rule 4:12 (18.4°)</span>
          <span>{SITE_INFO.coordinates}</span>
        </div>

        <h1 className="hero-headline">
          Built to protect what{' '}
          <span className="em-verdigris">matters.</span>
        </h1>

        <div className="hero-subgrid">
          <p className="hero-copy">
            Residential and commercial roofing across Denver and the Front
            Range. Inspected thoroughly, specified in writing, and photographed
            layer by layer before it disappears.
          </p>

          <div className="hero-cta-row">
            <EstimateSheetButtonLink variant="primary" href="/free-estimate">
              Request a Free Estimate
            </EstimateSheetButtonLink>

            <EstimateSheetButtonLink
              variant="secondary"
              href="/free-estimate?intent=inspection"
              modalParams={{ intent: 'inspection' }}
            >
              Schedule an inspection
            </EstimateSheetButtonLink>

            <EstimateSheetButtonLink
              variant="ghost"
              href="/projects/meridian"
              projectKey="meridian"
            >
              Inspect reference roof
            </EstimateSheetButtonLink>
          </div>
        </div>

        <div className="hero-drawing-stage">
          <div className="hero-dim-top" aria-hidden="true">
            <span>Eave Left</span>
            <div className="hero-dim-line" />
            <span>Peak 4:12 Pitch · 18.4° Gable Mask</span>
            <div className="hero-dim-line" />
            <span>Eave Right</span>
          </div>

          <HeroInteractiveStage>
            <div className="hero-gable-mask">
              {/* Replace with verified Denver residential gable roof installation photography before launch */}
              <GradedImage
                id="heroBandImg"
                src={SITE_INFO.heroImage}
                width={2400}
                height={1200}
                sizes="(max-width: 760px) 100vw, 1240px"
                priority
                placeholderNote="Annotated Denver roof elevation photograph"
                alt="Custom Denver residence viewed straight-on with dark charcoal standing-seam metal roof, cedar soffits, and copper gable flashing"
              />
            </div>
          </HeroInteractiveStage>

          <div
            className="hero-legend-mobile"
            aria-label="Annotated roof drawing callout legend"
          >
            {MOBILE_CALLOUT_LEGEND.map((callout) => (
              <div className="hero-legend-item" key={callout.key}>
                <em>{callout.code}</em>
                <strong>{callout.title}</strong>
                <span>{callout.fullNote}</span>
              </div>
            ))}
          </div>

          <div className="hero-facts-strip">
            <div className="hero-fact">
              <small>Credentials</small>
              <strong>{SITE_INFO.demoLicense}</strong>
            </div>
            <div className="hero-fact">
              <small>Front Range Tenure</small>
              <strong>
                {SITE_INFO.yearsInBusiness} years on the Front Range
              </strong>
            </div>
            <div className="hero-fact">
              <small>Client Record (Demo)</small>
              <strong>
                {SITE_INFO.demoRating} rating across{' '}
                {SITE_INFO.demoReviewCount} reviews
              </strong>
            </div>
            <div className="hero-fact">
              <small>Reference Plate</small>
              <strong>Meridian Ridge · 24-ga Standing Seam</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
