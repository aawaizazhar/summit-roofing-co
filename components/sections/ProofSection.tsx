'use client';

import {
  CREW_MEMBERS,
  DEMO_ACHIEVEMENTS,
  DEMO_CREDENTIALS,
  SAMPLE_TESTIMONIALS,
  SITE_INFO,
} from '@/data/roofing';
import { useSite } from '@/components/providers/SiteContext';
import { ButtonLink } from '@/components/ui/Button';
import GradedImage from '@/components/ui/GradedImage';
import {
  IconCert,
  IconClock,
  IconShield,
  IconUmbrella,
} from '@/components/ui/SummitIcons';

const CRED_ICONS = {
  licensed: IconShield,
  insured: IconUmbrella,
  manufacturer: IconCert,
  warranty: IconClock,
} as const;

export default function ProofSection() {
  const { openEstimateSheet } = useSite();

  return (
    <section
      className="section proof"
      id="proof"
      aria-labelledby="proofTitle"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="sheet-tag" data-reveal="">
              <b>S-02</b> Proof &amp; credentials · Demo showcase
            </span>
            <h2 id="proofTitle" data-reveal="">
              Proof, on the record.
            </h2>
          </div>
          <p className="section-note" data-reveal="">
            {SITE_INFO.demoNoticeProof}
          </p>
        </div>

        <div className="cred-grid" data-stagger="">
          {DEMO_CREDENTIALS.map((cred) => {
            const Icon = CRED_ICONS[cred.key];
            return (
              <div className="cred-cell" data-reveal="" key={cred.key}>
                <div className="cred-top">
                  <Icon />
                  <span className="cred-code">{cred.code}</span>
                </div>
                <strong>{cred.label}</strong>
                <span className="cred-id">{cred.identifier}</span>
                <span className="cred-detail">{cred.detail}</span>
              </div>
            );
          })}
        </div>

        <div
          className="demo-metrics-bar"
          data-stagger=""
          aria-label="Demonstration company track record"
        >
          {DEMO_ACHIEVEMENTS.map((item) => (
            <div className="demo-metric-cell" data-reveal="" key={item.label}>
              <strong className="demo-metric-val">{item.value}</strong>
              <span className="demo-metric-label">{item.label}</span>
              <span className="demo-metric-note">{item.note}</span>
            </div>
          ))}
        </div>

        <div className="testi-grid" data-stagger="">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <figure className="testi-sheet" data-reveal="" key={item.author}>
              <span className="testi-sample-stamp">Sample Client Note</span>
              <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
              <figcaption>
                <b>{item.author}</b>
                <span>{item.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="craft-ledger" data-reveal="">
          <p>
            Sample homeowner and commercial property references available upon
            estimate request.
          </p>
          <ButtonLink
            variant="ghost"
            href="/free-estimate?intent=references"
            onClick={(e) => {
              e.preventDefault();
              openEstimateSheet({ intent: 'references' });
            }}
          >
            Request references
          </ButtonLink>
        </div>

        <div className="crew-strip">
          <div className="crew-strip-head" data-reveal="">
            <div>
              <span className="sheet-tag">
                <b>S-02.4</b> Field Leadership &amp; Estimators
              </span>
              <h3>Meet the crew</h3>
            </div>
            <p>
              Four dedicated Front Range specialists overseeing inspection,
              fixed-scope estimating, daily installation quality, and final
              sign-off.
            </p>
          </div>
          <div className="crew-grid" data-stagger="">
            {CREW_MEMBERS.map((member) => (
              <article className="crew-card" data-reveal="" key={member.id}>
                <div className="crew-portrait">
                  <GradedImage
                    src={member.img}
                    alt={member.alt}
                    width={896}
                    height={1200}
                    sizes="(max-width: 720px) 100vw, (max-width: 1120px) 50vw, 280px"
                  />
                  <span className="crew-code">{member.code}</span>
                </div>
                <div className="crew-info">
                  <div className="crew-meta-line">
                    <span>{member.years} yrs experience</span>
                    <span aria-hidden="true">·</span>
                    <span>Denver Front Range</span>
                  </div>
                  <h4>{member.name}</h4>
                  <p className="crew-role">{member.role}</p>
                  <p className="crew-spec">{member.specialty}</p>
                  <p className="crew-bio">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
