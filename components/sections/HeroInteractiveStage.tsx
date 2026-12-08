'use client';

import React, { useState } from 'react';

const DESKTOP_CALLOUTS: Array<{
  key: string;
  code: string;
  title: string;
  note: string;
  posStyle: React.CSSProperties;
  linePath: string;
  dot: { cx: number; cy: number };
}> = [
  {
    key: 'ridge',
    code: 'D-01 / L-05',
    title: 'Ridge vent',
    note: 'Exhaust at the peak so warm, moist attic air leaves continuously.',
    posStyle: { top: '4%', left: '53%' },
    linePath: 'M 600 8 L 636 28',
    dot: { cx: 600, cy: 8 },
  },
  {
    key: 'ice',
    code: 'D-02 / L-03',
    title: 'Ice & water shield',
    note: 'Self-adhering membrane at eaves and valleys to stop freeze-thaw backup.',
    posStyle: { top: '6%', left: '2%' },
    linePath: 'M 196 130 L 245 278',
    dot: { cx: 245, cy: 278 },
  },
  {
    key: 'flashing',
    code: 'D-03 / L-04',
    title: 'Flashing',
    note: 'Formed metal at walls, valleys, and ridges where transitions meet weather.',
    posStyle: { top: '8%', right: '2%' },
    linePath: 'M 980 120 L 748 196',
    dot: { cx: 748, cy: 196 },
  },
  {
    key: 'vent',
    code: 'D-04 / L-06',
    title: 'Intake ventilation',
    note: 'Continuous soffit airflow feeding ridge exhaust to keep decking dry.',
    posStyle: { bottom: '8%', left: '2%' },
    linePath: 'M 215 456 L 348 352',
    dot: { cx: 348, cy: 352 },
  },
];

export default function HeroInteractiveStage({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeCallout, setActiveCallout] = useState<string>('ridge');

  return (
    <div className="hero-canvas">
      {children}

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
        {DESKTOP_CALLOUTS.map((c) => (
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

      {DESKTOP_CALLOUTS.map((callout) => (
        <button
          key={callout.key}
          type="button"
          className={`hero-callout${activeCallout === callout.key ? ' active' : ''}`}
          style={callout.posStyle}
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
  );
}
