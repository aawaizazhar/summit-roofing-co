'use client';

import React, { useRef, useState } from 'react';
import { MATERIALS } from '@/data/roofing';
import { resolveActiveMaterial } from '@/lib/reveal';
import type { MaterialKey } from '@/types/roofing';
import { useSite } from '@/components/providers/SiteContext';
import { Button, ButtonLink } from '@/components/ui/Button';
import GradedImage from '@/components/ui/GradedImage';

const SWATCH_CLASS: Record<MaterialKey, string> = {
  shingles: 'swatch-shingles',
  metal: 'swatch-metal',
  slate: 'swatch-slate',
  tile: 'swatch-tile',
  flat: 'swatch-flat',
};

export default function MaterialsSection({
  directLinks = false,
}: {
  directLinks?: boolean;
}) {
  const { openEstimateSheet } = useSite();
  const [selectedMat, setSelectedMat] = useState<MaterialKey>('shingles');
  const [compareMode, setCompareMode] = useState(false);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const activeMat = resolveActiveMaterial(selectedMat);

  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (index + 1) % MATERIALS.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (index - 1 + MATERIALS.length) % MATERIALS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = MATERIALS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const target = MATERIALS[nextIdx];
      setSelectedMat(target.key);
      setCompareMode(false);
      tabRefs.current[target.key]?.focus();
    }
  };

  return (
    <section
      className="section materials-section"
      id="materials"
      aria-labelledby="matTitle"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="sheet-tag" data-reveal="">
              <b>S-07</b> Material samples
            </span>
            <h2 id="matTitle" data-reveal="">
              Choose the system, not the brochure.
            </h2>
          </div>
          <div style={{ display: 'grid', gap: 14, justifyItems: 'start' }}>
            <p className="lead" data-reveal="">
              Inspect each physical sample board for wind, fire, weight, and
              service life, or open the full comparison ledger.
            </p>
            <Button
              variant="secondary"
              size="sm"
              id="viewCompare"
              aria-pressed={compareMode}
              onClick={() => setCompareMode((prev) => !prev)}
            >
              {compareMode ? 'Sample card view' : 'Compare all systems'}
            </Button>
          </div>
        </div>

        <div data-reveal="">
          <div
            className="sample-cards-grid"
            id="matTabs"
            role="tablist"
            aria-label="Roofing material sample cards"
          >
            {MATERIALS.map((mat, index) => {
              const isSelected = selectedMat === mat.key;
              return (
                <button
                  key={mat.key}
                  ref={(el) => {
                    tabRefs.current[mat.key] = el;
                  }}
                  type="button"
                  className="sample-card"
                  role="tab"
                  id={`tab-${mat.key}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${mat.key}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => {
                    setSelectedMat(mat.key);
                    setCompareMode(false);
                  }}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                >
                  <div
                    className={`sample-swatch ${SWATCH_CLASS[mat.key]}`}
                    aria-hidden="true"
                  />
                  <em>{mat.code}</em>
                  <strong>{mat.title}</strong>
                  <span className="sample-mini-spec">
                    {mat.typicalLife} · {mat.relativeCost}
                  </span>
                </button>
              );
            })}
          </div>

          <div id="matSheetView" hidden={compareMode}>
            <div className="mat-detail-sheet" id="matStage">
              <div
                key={activeMat.key}
                className="mat-panel active"
                role="tabpanel"
                id={`panel-${activeMat.key}`}
                aria-labelledby={`tab-${activeMat.key}`}
              >
                <div className="mat-media">
                  <span className="mat-tag">{activeMat.code} / Sample Spec</span>
                  {/* Replace with verified close-up material installation photography */}
                  <GradedImage
                    src={activeMat.img}
                    width={1200}
                    height={600}
                    sizes="(max-width: 960px) 100vw, 520px"
                    loading="eager"
                    alt={activeMat.alt}
                  />
                </div>
                <div className="mat-body">
                  <h3>{activeMat.fullTitle}</h3>
                  <p style={{ color: 'var(--ink-muted)' }}>{activeMat.desc}</p>
                  <dl className="mat-specs">
                    <div>
                      <dt>Typical life</dt>
                      <dd>{activeMat.typicalLife}</dd>
                    </div>
                    <div>
                      <dt>Weight</dt>
                      <dd>{activeMat.weight}</dd>
                    </div>
                    <div>
                      <dt>Fire rating</dt>
                      <dd>{activeMat.fireRating}</dd>
                    </div>
                    <div>
                      <dt>Wind rating</dt>
                      <dd>{activeMat.windRating}</dd>
                    </div>
                    <div>
                      <dt>Warranty</dt>
                      <dd>{activeMat.warranty}</dd>
                    </div>
                    <div>
                      <dt>Relative cost</dt>
                      <dd>{activeMat.relativeCost}</dd>
                    </div>
                  </dl>
                  <p style={{ fontSize: '0.92rem' }}>
                    <strong>Best for:</strong> {activeMat.bestFor}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 14,
                      marginTop: 6,
                    }}
                  >
                    <ButtonLink
                      variant="primary"
                      size="sm"
                      href={`/free-estimate?service=${activeMat.estimateService}`}
                      onClick={
                        directLinks
                          ? undefined
                          : (e) => {
                              e.preventDefault();
                              openEstimateSheet({
                                service: activeMat.estimateService,
                              });
                            }
                      }
                    >
                      Request a Free Estimate
                    </ButtonLink>
                    <span
                      style={{
                        fontFamily: 'var(--fm)',
                        fontSize: '0.72rem',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      Typical industry ranges, confirm per system
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="matCompareView" hidden={!compareMode}>
            <div className="cmp-wrap">
              <table className="cmp-table">
                <caption className="sr-only">
                  Comparison of roofing material systems, typical industry
                  ranges
                </caption>
                <thead>
                  <tr>
                    <th scope="col">System</th>
                    <th scope="col">Typical life</th>
                    <th scope="col">Weight / sq</th>
                    <th scope="col">Fire</th>
                    <th scope="col">Wind</th>
                    <th scope="col">Relative cost</th>
                    <th scope="col">Best for</th>
                  </tr>
                </thead>
                <tbody>
                  {MATERIALS.map((mat) => (
                    <tr key={mat.key}>
                      <td>
                        <span className="cmp-code">{mat.code}</span>
                        {mat.fullTitle}
                      </td>
                      <td>{mat.typicalLife}</td>
                      <td>{mat.weightShort}</td>
                      <td>{mat.fireRating}</td>
                      <td>{mat.windRating}</td>
                      <td>{mat.relativeCost}</td>
                      <td>{mat.bestForShort}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="cmp-note">
              Typical industry ranges for guidance. Exact specifications and
              warranty terms confirmed per system in your proposal.
              *System-dependent.
            </p>
            <div className="m-actions" style={{ marginTop: 18 }}>
              <ButtonLink
                variant="primary"
                size="sm"
                href="/free-estimate"
                onClick={
                  directLinks
                    ? undefined
                    : (e) => {
                        e.preventDefault();
                        openEstimateSheet();
                      }
                }
              >
                Request a Free Estimate
              </ButtonLink>
              <Button
                variant="ghost"
                size="sm"
                id="viewSheet"
                onClick={() => setCompareMode(false)}
              >
                Back to material samples
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
