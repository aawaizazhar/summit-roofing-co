'use client';

import React, { useState } from 'react';
import { ANATOMY_LAYERS, SITE_INFO } from '@/data/roofing';
import { useSite } from '@/components/providers/SiteContext';
import { ButtonLink } from '@/components/ui/Button';
import GradedImage from '@/components/ui/GradedImage';

const HERO_CALLOUTS = [
  {
    key: 'ridge',
    code: 'D-01 / L-05',
    title: 'Ridge vent',
    note:
      'Exhaust at the peak so warm, moist attic air leaves continuously.',
    fullNote: ANATOMY_LAYERS.find((l) => l.key === 'ridge')?.spec ?? '',
    posStyle: { top: '4%', left: '53%' },
    linePath: 'M 600 8 L 636 28',
    dot: { cx: 600, cy: 8 },
  },
  {
    key: 'ice',
    code: 'D-02 / L-03',
    title: 'Ice & water shield',
    note:
      'Self-adhering membrane at eaves and valleys to stop freeze-thaw backup.',
    fullNote: ANATOMY_LAYERS.find((l) => l.key === 'ice')?.spec ?? '',
    posStyle: { top: '6%', left: '2%' },
    linePath: 'M 196 130 L 245 278',
    dot: { cx: 245, cy: 278 },
  },
  {
    key: 'flashing',
    code: 'D-03 / L-04',
    title: 'Flashing',
    note:
      'Formed metal at walls, valleys, and ridges where transitions meet weather.',
    fullNote: ANATOMY_LAYERS.find((l) => l.key === 'flashing')?.spec ?? '',
    posStyle: { top: '8%', right: '2%' },
    linePath: 'M 980 120 L 748 196',
    dot: { cx: 748, cy: 196 },
  },
  {
    key: 'vent',
    code: 'D-04 / L-06',
    title: 'Intake ventilation',
    note: 'Continuous soffit airflow feeding ridge exhaust to keep decking dry.',
    fullNote: ANATOMY_LAYERS.find((l) => l.key === 'vent')?.spec ?? '',
    posStyle: { bottom: '8%', left: '2%' },
    linePath: 'M 215 456 L 348 352',
    dot: { cx: 348, cy: 352 },
  },
];

export default function HeroSection() {
  const { openEstimateSheet, openProjectSheet } = useSite();
  const [activeCallout, setActiveCallout] = useState<string>('ridge');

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
            <ButtonLink
              variant="primary"
              href="/free-estimate"
              onClick={(e) => {
                e.preventDefault();
                openEstimateSheet();
              }}
            >
              Request a Free Estimate
            </ButtonLink>

            <ButtonLink
              variant="secondary"
              href="/free-estimate?intent=inspection"
              onClick={(e) => {
                e.preventDefault();
                openEstimateSheet({ intent: 'inspection' });
              }}
            >
              Schedule an inspection
            </ButtonLink>

            <ButtonLink
              variant="ghost"
              href="/projects/meridian"
              onClick={(e) => {
                e.preventDefault();
                openProjectSheet('meridian');
              }}
            >
              Inspect reference roof
            </ButtonLink>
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

          <div className="hero-canvas">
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

            <svg
              className="hero-svg-overlay"
              viewBox="0 0 1200 600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                className="hero-roof-trace"
                d="M 0 225 L 600 0 L 1200 225"
              />
              {HERO_CALLOUTS.map((c) => (
                <g key={c.key}>
                  <path className="hero-leader-path" d={c.linePath} />
                  <circle
                    cx={c.dot.cx}
                    cy={c.dot.cy}
                    r={activeCallout === c.key ? 7 : 5}
                    fill="#C5391B"
                    stroke="#FAF9F6"
                    strokeWidth="2"
                  />
                </g>
              ))}
            </svg>

            {HERO_CALLOUTS.map((callout) => (
              <button
                key={callout.key}
                type="button"
                className={`hero-callout${activeCallout === callout.key ? ' active' : ''}`}
                style={callout.posStyle as React.CSSProperties}
                onMouseEnter={() => setActiveCallout(callout.key)}
                onFocus={() => setActiveCallout(callout.key)}
                onClick={() => {
                  setActiveCallout(callout.key);
                  const anatomy = document.getElementById('anatomy');
                  if (anatomy) anatomy.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <em>{callout.code}</em>
                <strong>{callout.title}</strong>
                <span>{callout.note}</span>
              </button>
            ))}
          </div>

          <div
            className="hero-legend-mobile"
            aria-label="Annotated roof drawing callout legend"
          >
            {HERO_CALLOUTS.map((callout) => (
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
