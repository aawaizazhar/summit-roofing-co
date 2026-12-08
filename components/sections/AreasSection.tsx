'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import { REGIONS } from '@/data/regions';
import { SITE_INFO } from '@/data/site-shell';
import {
  getNextInspectionDate,
  isServedZip,
  isValidZip,
} from '@/lib/validation';
import { useSite } from '@/components/providers/SiteContext';
import { Button, ButtonLink } from '@/components/ui/Button';
import type { RegionKey } from '@/types/roofing';

interface ZipOutcome {
  kind: 'ok' | 'bad';
  zip: string;
  nextDate?: string;
}

export default function AreasSection({
  directLinks = false,
}: {
  directLinks?: boolean;
}) {
  const { openEstimateSheet } = useSite();
  const [zipInput, setZipInput] = useState('');
  const [zipError, setZipError] = useState(false);
  const [zipOutcome, setZipOutcome] = useState<ZipOutcome | null>(null);
  const [activeRegion, setActiveRegion] = useState<RegionKey | null>(null);

  const handleZipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = zipInput.trim();
    if (!isValidZip(cleaned)) {
      setZipError(true);
      setZipOutcome(null);
      return;
    }
    setZipError(false);
    if (isServedZip(cleaned)) {
      setZipOutcome({
        kind: 'ok',
        zip: cleaned,
        nextDate: getNextInspectionDate(),
      });
    } else {
      setZipOutcome({
        kind: 'bad',
        zip: cleaned,
      });
    }
  };

  return (
    <section className="section" id="areas" aria-labelledby="areasTitle">
      <div className="container areas-grid">
        <div>
          <span className="sheet-tag" data-reveal="">
            <b>S-09</b> Service areas · Survey plat
          </span>
          <h2 id="areasTitle" data-reveal="" style={{ marginTop: 14 }}>
            Where the line runs.
          </h2>
          <p className="lead" data-reveal="" style={{ marginTop: 14 }}>
            Rooted in Denver, built for the Front Range. Regional crews, one
            dispatch. Core-area estimates typically scheduled within{' '}
            {SITE_INFO.dispatchWindow}.
          </p>

          <div className="zip-card" data-reveal="">
            <h3>Check your coverage</h3>
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem', marginTop: 4 }}>
              Enter a 5-digit ZIP to verify dispatch corridor coverage.
            </p>
            <form
              className="zip-form"
              id="zipForm"
              noValidate
              onSubmit={handleZipSubmit}
            >
              <label className="sr-only" htmlFor="zipInput">
                ZIP code
              </label>
              <input
                id="zipInput"
                className={zipError ? 'err' : undefined}
                inputMode="numeric"
                maxLength={5}
                placeholder="e.g. 80202"
                autoComplete="postal-code"
                aria-describedby="zipErr zipResult"
                value={zipInput}
                onChange={(e) => {
                  setZipInput(e.target.value);
                  if (zipError) setZipError(false);
                }}
              />
              <Button variant="secondary" size="sm" type="submit">
                Check ZIP
              </Button>
            </form>
            <p className={`zip-err${zipError ? ' show' : ''}`} id="zipErr">
              Please enter a valid 5-digit ZIP code.
            </p>
            <div
              className={`zip-result${
                zipOutcome
                  ? ` show ${zipOutcome.kind === 'ok' ? 'ok' : 'bad'}`
                  : ''
              }`}
              id="zipResult"
              role="status"
              aria-live="polite"
            >
              {zipOutcome?.kind === 'ok' && (
                <>
                  <span>
                    Core area confirmed for <strong>{zipOutcome.zip}</strong>.
                    Earliest inspection slot typically from{' '}
                    <strong>{zipOutcome.nextDate}</strong>.{' '}
                  </span>
                  {directLinks ? (
                    <ButtonLink
                      variant="primary"
                      size="sm"
                      href={`/free-estimate?intent=inspection&zip=${encodeURIComponent(
                        zipOutcome.zip,
                      )}`}
                      style={{ marginLeft: 8 }}
                    >
                      Request a Free Estimate
                    </ButtonLink>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      style={{ marginLeft: 8 }}
                      onClick={() =>
                        openEstimateSheet({
                          intent: 'inspection',
                          zip: zipOutcome.zip,
                        })
                      }
                    >
                      Request a Free Estimate
                    </Button>
                  )}
                </>
              )}
              {zipOutcome?.kind === 'bad' && (
                <>
                  <span>
                    <strong>{zipOutcome.zip}</strong> is outside our automatic
                    list, though we still review Front Range projects
                    individually. Call{' '}
                    <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a> or{' '}
                  </span>
                  {directLinks ? (
                    <Link
                      href={`/free-estimate?intent=estimate&zip=${encodeURIComponent(
                        zipOutcome.zip,
                      )}`}
                      style={{ textDecoration: 'underline', fontWeight: 600 }}
                    >
                      request a check
                    </Link>
                  ) : (
                    <button
                      type="button"
                      style={{
                        color: 'inherit',
                        textDecoration: 'underline',
                        fontWeight: 700,
                      }}
                      onClick={() =>
                        openEstimateSheet({
                          intent: 'estimate',
                          zip: zipOutcome.zip,
                        })
                      }
                    >
                      request a check
                    </button>
                  )}
                  <span>.</span>
                </>
              )}
            </div>
          </div>

          <div className="region-grid" data-stagger="">
            {REGIONS.map((region) => (
              <div
                key={region.key}
                className={`region${activeRegion === region.key ? ' hl' : ''}`}
                data-region={region.key}
                data-reveal=""
                onMouseEnter={() => setActiveRegion(region.key)}
                onMouseLeave={() => setActiveRegion(null)}
              >
                <h3>
                  {directLinks ? (
                    <Link href={`/service-areas/${region.slug}`}>
                      {region.title}
                    </Link>
                  ) : (
                    region.title
                  )}
                </h3>
                <p>{region.citiesSummary}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="map-card" data-reveal="">
          <div className="mc-head">
            <em>Survey Plat · Front Range corridor</em>
            <span>Schematic, NTS</span>
          </div>
          <svg
            className="map-svg"
            viewBox="0 0 400 500"
            role="img"
            aria-label="Schematic map of the Front Range service corridor from Fort Collins through Denver to the foothills"
          >
            <g aria-hidden="true">
              <path
                className="grid-l"
                d="M0 100H400M0 200H400M0 300H400M0 400H400M100 0V500M200 0V500M300 0V500"
              />
              <path
                className="corridor"
                d="M212 42 C206 110 216 180 208 250 C202 330 214 400 206 462"
              />
              <path
                className="branch"
                d="M212 62 L262 74M208 150 L176 182M208 250 L268 288M208 250 L148 292M204 344 L126 368M126 368 L108 404M148 292 L84 280"
              />
            </g>

            {[
              { region: 'north' as RegionKey, label: 'Fort Collins, Northern Colorado', cx: 212, cy: 46, tx: 222, ty: 50, text: 'Fort Collins' },
              { region: 'north' as RegionKey, label: 'Loveland, Northern Colorado', cx: 210, cy: 88, tx: 220, ty: 92, text: 'Loveland' },
              { region: 'north' as RegionKey, label: 'Greeley, Northern Colorado', cx: 262, cy: 74, tx: 272, ty: 78, text: 'Greeley' },
              { region: 'boulder' as RegionKey, label: 'Longmont, Boulder and North', cx: 206, cy: 148, tx: 216, ty: 146, text: 'Longmont' },
              { region: 'boulder' as RegionKey, label: 'Boulder, Boulder and North', cx: 176, cy: 182, tx: 112, ty: 176, text: 'Boulder' },
              { region: 'boulder' as RegionKey, label: 'Erie, Boulder and North', cx: 224, cy: 176, tx: 234, ty: 180, text: 'Erie' },
              { region: 'boulder' as RegionKey, label: 'Broomfield, Boulder and North', cx: 196, cy: 212, tx: 206, ty: 216, text: 'Broomfield' },
              { region: 'metro' as RegionKey, label: 'Denver headquarters, Denver Metro', cx: 208, cy: 250, tx: 220, ty: 246, text: 'Denver HQ', hq: true },
              { region: 'metro' as RegionKey, label: 'Aurora, Denver Metro', cx: 268, cy: 288, tx: 278, ty: 292, text: 'Aurora' },
              { region: 'metro' as RegionKey, label: 'Lakewood, Denver Metro', cx: 176, cy: 304, tx: 112, ty: 310, text: 'Lakewood' },
              { region: 'metro' as RegionKey, label: 'Littleton, Denver Metro', cx: 196, cy: 340, tx: 206, ty: 344, text: 'Littleton' },
              { region: 'metro' as RegionKey, label: 'Highlands Ranch, Denver Metro', cx: 204, cy: 376, tx: 214, ty: 380, text: 'Highlands Ranch' },
              { region: 'metro' as RegionKey, label: 'Centennial, Denver Metro', cx: 236, cy: 352, tx: 246, ty: 356, text: 'Centennial' },
              { region: 'foothills' as RegionKey, label: 'Golden, Foothills and Mountain', cx: 148, cy: 292, tx: 96, ty: 288, text: 'Golden' },
              { region: 'foothills' as RegionKey, label: 'Idaho Springs, Foothills and Mountain', cx: 84, cy: 280, tx: 20, ty: 272, text: 'Idaho Springs' },
              { region: 'foothills' as RegionKey, label: 'Evergreen, Foothills and Mountain', cx: 126, cy: 368, tx: 60, ty: 362, text: 'Evergreen' },
              { region: 'foothills' as RegionKey, label: 'Conifer, Foothills and Mountain', cx: 108, cy: 404, tx: 46, ty: 410, text: 'Conifer' },
            ].map((dot) => (
              <g
                key={dot.text}
                className={`map-dot${dot.hq ? ' hq' : ''}${
                  activeRegion === dot.region ? ' hl' : ''
                }`}
                data-region={dot.region}
                tabIndex={0}
                role="img"
                aria-label={dot.label}
                onMouseEnter={() => setActiveRegion(dot.region)}
                onMouseLeave={() => setActiveRegion(null)}
                onFocus={() => setActiveRegion(dot.region)}
                onBlur={() => setActiveRegion(null)}
              >
                <circle cx={dot.cx} cy={dot.cy} r={dot.hq ? 6 : 3.5} />
                <text x={dot.tx} y={dot.ty}>
                  {dot.text}
                </text>
              </g>
            ))}
          </svg>
          <div className="map-legend">
            <span>
              <i style={{ background: 'var(--copper-dark)' }} />
              Dispatch / Denver
            </span>
            <span>
              <i style={{ background: 'var(--chalk-muted)' }} />
              Service cities
            </span>
            <span>
              <i style={{ background: 'var(--verdigris-hi)' }} />
              Hover to locate region
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
