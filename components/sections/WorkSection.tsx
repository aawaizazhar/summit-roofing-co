'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import React, { Suspense, useEffect, useState } from 'react';
import { PROJECTS } from '@/data/roofing';
import { padZero } from '@/lib/validation';
import type { ProjectFilter, ProjectItem } from '@/types/roofing';
import { useSite } from '@/components/providers/SiteContext';
import GradedImage from '@/components/ui/GradedImage';
import { IconArrowUr, IconPin } from '@/components/ui/SummitIcons';

const FILTER_OPTIONS: Array<{
  key: ProjectFilter;
  label: string;
}> = [
  { key: 'all', label: 'All · 06' },
  { key: 'residential', label: 'Residential · 04' },
  { key: 'commercial', label: 'Commercial · 01' },
  { key: 'restoration', label: 'Restoration · 01' },
];

const GREASE_NOTES: Record<string, { label: string; d: string }> = {
  meridian: {
    label: 'Ridge & snow guard check',
    d: 'M 74 52 C 118 32 195 36 218 68 C 234 94 180 124 126 118 C 72 112 52 78 74 52 Z',
  },
  halston: {
    label: 'Scupper & TPO seam check',
    d: 'M 95 65 C 145 48 215 55 224 85 C 230 112 170 132 118 122 C 74 114 70 76 95 65 Z',
  },
  cedar: {
    label: 'Ventilation & dormer flashing',
    d: 'M 88 46 C 142 30 202 44 212 74 C 218 102 162 126 112 114 C 66 102 62 60 88 46 Z',
  },
  wexley: {
    label: '20-oz copper valley detail',
    d: 'M 68 58 C 122 36 188 42 204 72 C 218 104 166 128 114 118 C 68 110 48 76 68 58 Z',
  },
  northgate: {
    label: 'Cricket line transition',
    d: 'M 102 52 C 156 38 220 50 226 80 C 230 108 176 126 124 116 C 84 108 82 64 102 52 Z',
  },
  birchwood: {
    label: 'Class 4 impact field inspection',
    d: 'M 78 54 C 130 34 198 40 212 70 C 224 100 170 124 118 116 C 72 108 58 72 78 54 Z',
  },
};

function ShingleCard({
  proj,
  directLinks,
  onOpenProject,
}: {
  proj: ProjectItem;
  directLinks: boolean;
  onOpenProject: (key: string) => void;
}) {
  const [lensPos, setLensPos] = useState<{
    x: number;
    y: number;
    pctX: number;
    pctY: number;
  } | null>(null);
  const [touchInspected, setTouchInspected] = useState(false);
  const note = GREASE_NOTES[proj.key] ?? GREASE_NOTES.meridian;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pctX = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const pctY = Math.max(0, Math.min(100, (y / rect.height) * 100));
    setLensPos({ x, y, pctX, pctY });
  };

  return (
    <article
      className={`shingle-card${touchInspected ? ' is-inspected' : ''}`}
    >
      <Link
        href={`/projects/${proj.key}`}
        onClick={
          directLinks
            ? undefined
            : (e) => {
                e.preventDefault();
                onOpenProject(proj.key);
              }
        }
      >
        <div
          className="shingle-media"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setLensPos(null)}
        >
          <span className="shingle-code-tab">
            {proj.code} · {proj.cat}
          </span>

          {/* Replace with verified project photography before launch */}
          <GradedImage
            src={proj.img}
            width={1400}
            height={875}
            sizes="(max-width: 760px) 100vw, 440px"
            alt={proj.alt}
          />

          <svg
            className="grease-mark-svg"
            viewBox="0 0 320 200"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={note.d} />
            <path d="M 218 68 L 254 44" />
          </svg>

          {lensPos ? (
            <div
              className="inspection-lens"
              aria-hidden="true"
              style={{
                left: `${lensPos.x}px`,
                top: `${lensPos.y}px`,
                backgroundImage: `url(/_next/image?url=${encodeURIComponent(proj.img)}&w=1080&q=75)`,
                backgroundSize: '230% 230%',
                backgroundPosition: `${lensPos.pctX}% ${lensPos.pctY}%`,
              }}
            >
              <span>{note.label}</span>
            </div>
          ) : null}
        </div>
      </Link>

      <div className="shingle-cap">
        <span className="shingle-loc">
          <IconPin />
          {proj.loc} · {proj.materialLabel}
        </span>
        <h3>
          <Link
            href={`/projects/${proj.key}`}
            onClick={
              directLinks
                ? undefined
                : (e) => {
                    e.preventDefault();
                    onOpenProject(proj.key);
                  }
            }
          >
            {proj.title}
          </Link>
        </h3>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            marginTop: 4,
          }}
        >
          <Link
            href={`/projects/${proj.key}`}
            className="hnav-link"
            style={{
              color: 'var(--verdigris)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              whiteSpace: 'nowrap',
            }}
            onClick={
              directLinks
                ? undefined
                : (e) => {
                    e.preventDefault();
                    onOpenProject(proj.key);
                  }
            }
          >
            Open sheet <IconArrowUr />
          </Link>
          <button
            type="button"
            className="shingle-inspect-toggle"
            aria-pressed={touchInspected}
            onClick={() => setTouchInspected((prev) => !prev)}
          >
            {touchInspected ? 'Hide marks' : 'Inspect marks'}
          </button>
        </div>
      </div>
    </article>
  );
}

const VALID_FILTERS: ProjectFilter[] = [
  'all',
  'residential',
  'commercial',
  'restoration',
];

function WorkFilterUrlSync({
  setWorkFilter,
}: {
  setWorkFilter: (filter: ProjectFilter) => void;
}) {
  const searchParams = useSearchParams();
  const filterParam = searchParams.get('filter');

  useEffect(() => {
    if (filterParam && VALID_FILTERS.includes(filterParam as ProjectFilter)) {
      setWorkFilter(filterParam as ProjectFilter);
    }
  }, [filterParam, setWorkFilter]);

  return null;
}

export default function WorkSection({
  directLinks = false,
  syncUrlFilter = false,
}: {
  directLinks?: boolean;
  syncUrlFilter?: boolean;
}) {
  const { workFilter, setWorkFilter, openProjectSheet } = useSite();

  const filtered = PROJECTS.filter(
    (p) => workFilter === 'all' || p.catKey === workFilter,
  );
  const firstCourse = filtered.slice(0, 3);
  const secondCourse = filtered.slice(3, 6);

  return (
    <section
      className="section work-section"
      id="work"
      aria-labelledby="workTitle"
    >
      {syncUrlFilter ? (
        <Suspense fallback={null}>
          <WorkFilterUrlSync setWorkFilter={setWorkFilter} />
        </Suspense>
      ) : null}
      <div className="container">
        <div className="section-head">
          <div>
            <span className="sheet-tag" data-reveal="">
              <b>S-05</b> Work · Shingle courses
            </span>
            <h2 id="workTitle" data-reveal="">
              A contact sheet of rooflines.
            </h2>
          </div>
          <p className="section-note" data-reveal="">
            Arranged in overlapping offset shingle courses. Move over any
            plate to run an inspection lens and grease-pencil check.
          </p>
        </div>

        <div className="work-controls-bar" data-reveal="">
          <div
            className="work-filters"
            id="workFilters"
            role="group"
            aria-label="Filter projects"
          >
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                className="filter-btn"
                aria-pressed={workFilter === opt.key}
                onClick={() => setWorkFilter(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <span
            id="workCount"
            style={{
              fontFamily: 'var(--fm)',
              fontSize: '0.78rem',
              color: 'var(--ink-muted)',
            }}
          >
            Showing {padZero(filtered.length)} / {padZero(PROJECTS.length)} plates
          </span>
        </div>

        <div className="shingle-courses">
          <div className="shingle-course-row row-a">
            {firstCourse.map((proj) => (
              <ShingleCard
                key={proj.key}
                proj={proj}
                directLinks={directLinks}
                onOpenProject={openProjectSheet}
              />
            ))}
          </div>

          {secondCourse.length > 0 ? (
            <div className="shingle-course-row row-b">
              {secondCourse.map((proj) => (
                <ShingleCard
                  key={proj.key}
                  proj={proj}
                  directLinks={directLinks}
                  onOpenProject={openProjectSheet}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
