import { SERVICE_LIST, SERVICES, SITE_INFO } from '@/data/roofing';
import ServicesIndexClient, {
  type ServiceIndexPreviewItem,
} from '@/components/sections/ServicesIndexClient';
import { ButtonLink } from '@/components/ui/Button';
import EstimateSheetButtonLink from '@/components/ui/EstimateSheetButtonLink';
import { IconPhone } from '@/components/ui/SummitIcons';

const REGULAR_SERVICES: ServiceIndexPreviewItem[] = SERVICE_LIST.filter(
  (s) => s.key !== 'storm',
).map((s) => ({
  key: s.key,
  code: s.code,
  title: s.title,
  shortDesc: s.shortDesc,
  desc: s.desc,
  timeline: s.timeline,
  materials: s.materials,
  img: s.img,
  width: s.width,
  height: s.height,
  alt: s.alt,
}));

export default function ServicesSection({
  directLinks = false,
}: {
  directLinks?: boolean;
}) {
  const storm = SERVICES.storm;

  return (
    <section className="section" id="services" aria-labelledby="svcTitle">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="sheet-tag" data-reveal="">
              <b>S-04</b> Services index
            </span>
            <h2 id="svcTitle" data-reveal="">
              Six ways we take responsibility.
            </h2>
          </div>
          <p className="section-note" data-reveal="">
            Typographic index sheet. Select any line item to open its written
            scope, documentation list, and material options.
          </p>
        </div>

        <ServicesIndexClient
          services={REGULAR_SERVICES}
          directLinks={directLinks}
        />

        <div className="svc-storm-callout" data-reveal="">
          <div>
            <span className="storm-flag">
              <i aria-hidden="true" />
              24/7 storm dispatch · {storm.code}
            </span>
            <h3 style={{ color: 'var(--chalk-text)', fontSize: '1.85rem' }}>
              {storm.title}
            </h3>
            <p style={{ color: 'var(--chalk-muted)', marginTop: 10 }}>
              {storm.shortDesc}
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px 20px',
                alignItems: 'center',
                marginTop: 22,
              }}
            >
              <ButtonLink
                variant="phone"
                inverse
                size="sm"
                href={SITE_INFO.phoneHref}
                icon={<IconPhone />}
              >
                Call {SITE_INFO.phoneDisplay}
              </ButtonLink>
              <EstimateSheetButtonLink
                variant="ghost"
                inverse
                href={`/services/${storm.key}`}
                serviceKey={storm.key}
                directLinks={directLinks}
              >
                Open storm scope sheet
              </EstimateSheetButtonLink>
            </div>
          </div>

          <div>
            <span
              className="sheet-tag"
              style={{ color: 'var(--chalk-muted)', marginBottom: 12 }}
            >
              <b>PROTOCOL</b> Adjuster-ready claim handling
            </span>
            <ol
              className="storm-steps"
              aria-label="How insurance claims work with us"
            >
              <li>
                <b>01</b>
                <span>
                  We document hail and wind damage with dated photography and
                  slope-by-slope mapping.
                </span>
              </li>
              <li>
                <b>02</b>
                <span>
                  We meet your adjuster on site and walk the line-item scope
                  together.
                </span>
              </li>
              <li>
                <b>03</b>
                <span>
                  We manage the rebuild through final magnet sweep, sign-off, and
                  written warranty packet.
                </span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
