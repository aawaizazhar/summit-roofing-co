'use client';

import React, { useRef, useState } from 'react';
import { ANATOMY_LAYERS } from '@/data/roofing';
import type { AnatomyLayerKey } from '@/types/roofing';
import { useSite } from '@/components/providers/SiteContext';
import { ButtonLink } from '@/components/ui/Button';
import { IconPlus } from '@/components/ui/SummitIcons';

const TAG_POSITIONS: Record<
  AnatomyLayerKey,
  { cx: number; cy: number; num: string; label: string }
> = {
  surface: { cx: 118, cy: 102, num: '1', label: 'Highlight roofing surface' },
  under: { cx: 52, cy: 208, num: '2', label: 'Highlight underlayment' },
  ice: { cx: 36, cy: 300, num: '3', label: 'Highlight ice and water shield' },
  flashing: { cx: 520, cy: 108, num: '4', label: 'Highlight flashing' },
  ridge: { cx: 392, cy: 26, num: '5', label: 'Highlight ridge vent' },
  vent: { cx: 452, cy: 258, num: '6', label: 'Highlight intake ventilation' },
};

export default function AnatomySection() {
  const { openServiceSheet } = useSite();
  const [selected, setSelected] = useState<AnatomyLayerKey>('surface');
  const [previewed, setPreviewed] = useState<AnatomyLayerKey | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeKey = previewed ?? selected;
  const activeLayer =
    ANATOMY_LAYERS.find((l) => l.key === activeKey) ?? ANATOMY_LAYERS[0];

  const handleListKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowDown') nextIdx = (index + 1) % ANATOMY_LAYERS.length;
    else if (e.key === 'ArrowUp')
      nextIdx = (index - 1 + ANATOMY_LAYERS.length) % ANATOMY_LAYERS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = ANATOMY_LAYERS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const target = ANATOMY_LAYERS[nextIdx];
      setSelected(target.key);
      setPreviewed(null);
      btnRefs.current[target.key]?.focus();
    }
  };

  return (
    <section
      className="section tar-sheet"
      id="anatomy"
      aria-labelledby="anatomyTitle"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="sheet-tag" data-reveal="">
              <b>S-03</b> Anatomy of a roof
            </span>
            <h2 id="anatomyTitle" data-reveal="">
              What you can&apos;t see is what we protect.
            </h2>
          </div>
          <p className="lead" data-reveal="">
            Select a layer. Every one is specified in your proposal and
            photographed before the next covers it.
          </p>
        </div>

        <div className="anatomy-grid">
          <div className="anatomy-stage" data-reveal="">
            <span className="stage-note">
              Cross-section A-A · Scale NTS · Grease-pencil highlight
            </span>
            <svg
              className="a-svg"
              id="anatomySvg"
              viewBox="0 0 640 400"
              role="img"
              aria-label="Cross-section of a pitched roof assembly: surface, underlayment, ice and water shield, flashing, ridge vent, intake ventilation"
            >
              <g className="deck" aria-hidden="true">
                <path d="M70 292 L320 52 L570 292" strokeWidth="2.5" />
                <path d="M70 292 H570" strokeWidth="2" />
                <path
                  d="M84 292 L320 66 L556 292"
                  strokeWidth="1.2"
                  opacity=".5"
                />
              </g>
              <g
                className={`layer${activeKey === 'surface' ? ' on' : ''}`}
                aria-hidden="true"
              >
                <path d="M53 275 L303 35" strokeWidth="6" />
                <path d="M337 35 L587 275" strokeWidth="6" />
              </g>
              <g
                className={`layer${activeKey === 'under' ? ' on' : ''}`}
                aria-hidden="true"
              >
                <path d="M61 283 L311 43" strokeWidth="2" />
                <path d="M329 43 L579 283" strokeWidth="2" />
              </g>
              <g
                className={`layer${activeKey === 'ice' ? ' on' : ''}`}
                aria-hidden="true"
              >
                <path d="M66 288 L166 192" strokeWidth="7" />
                <path d="M574 288 L524 240" strokeWidth="7" />
              </g>
              <g
                className={`layer${activeKey === 'flashing' ? ' on' : ''}`}
                aria-hidden="true"
              >
                <rect x="436" y="135" width="24" height="40" strokeWidth="2" />
                <path
                  d="M430 181 L436 175 L460 175 L466 169"
                  strokeWidth="2.5"
                />
              </g>
              <g
                className={`layer${activeKey === 'ridge' ? ' on' : ''}`}
                aria-hidden="true"
              >
                <path d="M296 28 L320 14 L344 28" strokeWidth="3" />
                <path
                  d="M310 44 V30 M306 34 L310 28 L314 34"
                  strokeWidth="1.8"
                />
                <path
                  d="M330 44 V30 M326 34 L330 28 L334 34"
                  strokeWidth="1.8"
                />
              </g>
              <g
                className={`layer${activeKey === 'vent' ? ' on' : ''}`}
                aria-hidden="true"
              >
                <path
                  d="M60 306 C80 300 92 292 104 280 M98 284 L104 278 L110 282"
                  strokeWidth="1.8"
                />
                <path
                  d="M580 306 C560 300 548 292 536 280 M530 284 L536 278 L542 282"
                  strokeWidth="1.8"
                />
                <path
                  d="M110 276 C180 230 260 140 314 62 M308 66 L314 60 L320 66"
                  strokeWidth="1.5"
                  strokeDasharray="4 5"
                />
                <path
                  d="M530 276 C460 230 380 140 326 62 M320 66 L326 60 L332 66"
                  strokeWidth="1.5"
                  strokeDasharray="4 5"
                />
              </g>
              <g aria-hidden="true">
                <path className="leader" d="M128 110 L176 152" />
                <path className="leader" d="M62 214 L150 198" />
                <path className="leader" d="M46 296 L96 259" />
                <path className="leader" d="M512 118 L462 150" />
                <path className="leader" d="M381 30 L346 24" />
                <path className="leader" d="M441 252 L420 205" />
              </g>

              {ANATOMY_LAYERS.map((layer) => {
                const pos = TAG_POSITIONS[layer.key];
                const isOn = activeKey === layer.key;
                return (
                  <g
                    key={layer.key}
                    className={`a-tag${isOn ? ' on' : ''}`}
                    tabIndex={0}
                    role="button"
                    aria-label={pos.label}
                    onClick={() => {
                      setSelected(layer.key);
                      setPreviewed(null);
                      const btn = btnRefs.current[layer.key];
                      btn?.focus();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelected(layer.key);
                        setPreviewed(null);
                        btnRefs.current[layer.key]?.focus();
                      }
                    }}
                  >
                    <circle cx={pos.cx} cy={pos.cy} r={12} />
                    <text x={pos.cx} y={pos.cy + 4}>
                      {pos.num}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div data-reveal="">
            <div
              className="anatomy-list"
              id="anatomyList"
              role="group"
              aria-label="Roof assembly layers"
            >
              {ANATOMY_LAYERS.map((layer, index) => {
                const isSelected = selected === layer.key;
                const isPreview = previewed === layer.key;
                return (
                  <button
                    key={layer.key}
                    ref={(el) => {
                      btnRefs.current[layer.key] = el;
                    }}
                    type="button"
                    className={`anatomy-btn${isPreview ? ' preview' : ''}`}
                    aria-expanded={isSelected}
                    aria-controls="anatomyDetail"
                    onClick={() => {
                      setSelected(layer.key);
                      setPreviewed(null);
                    }}
                    onPointerEnter={() => setPreviewed(layer.key)}
                    onPointerLeave={() => setPreviewed(null)}
                    onFocus={() => setPreviewed(layer.key)}
                    onBlur={() => setPreviewed(null)}
                    onKeyDown={(e) => handleListKeyDown(e, index)}
                  >
                    <em>{layer.code}</em>
                    <strong>{layer.name}</strong>
                    <IconPlus />
                  </button>
                );
              })}
            </div>

            <div className="anatomy-detail" id="anatomyDetail" aria-live="polite">
              <h3>{activeLayer.name}</h3>
              <p>{activeLayer.spec}</p>
              <p className="why">
                <b>Why it matters</b>
                {activeLayer.why}
              </p>
              <ButtonLink
                variant="ghost"
                inverse
                href={`/services/${activeLayer.link}`}
                onClick={(e) => {
                  e.preventDefault();
                  openServiceSheet(activeLayer.link);
                }}
              >
                Related service sheet
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
