'use client';

import React, { useEffect, useRef, useState } from 'react';
import { PROCESS_PHASES } from '@/data/roofing';
import { isElementInRevealRange } from '@/lib/reveal';
import { useSite } from '@/components/providers/SiteContext';
import { Button } from '@/components/ui/Button';
import { IconClock, IconDoc } from '@/components/ui/SummitIcons';

export default function ProcessSection() {
  const { openSampleReport } = useSite();
  const timelineRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    const checkInView = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 900;
      if (isElementInRevealRange(rect.top, vh, -20)) {
        setDrawn(true);
      }
    };

    checkInView();
    if (typeof IntersectionObserver === 'undefined') {
      window.addEventListener('scroll', checkInView, { passive: true, capture: true });
      return () => window.removeEventListener('scroll', checkInView, { capture: true });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.02, rootMargin: '100px 0px 100px 0px' },
    );

    observer.observe(el);
    window.addEventListener('scroll', checkInView, { passive: true, capture: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkInView, { capture: true });
    };
  }, []);

  return (
    <section className="section" id="process" aria-labelledby="procTitle">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="sheet-tag" data-reveal="">
              <b>S-06</b> Process · Chalk line
            </span>
            <h2 id="procTitle" data-reveal="">
              Five phases. Five documents.
            </h2>
          </div>
          <p className="lead" data-reveal="">
            Every phase snaps cleanly into a document you keep. That is how a
            roof stops being a leap of faith.
          </p>
        </div>

        <div
          ref={timelineRef}
          className={`chalk-timeline${drawn ? ' is-drawn' : ''}`}
        >
          <svg
            className="chalk-track"
            viewBox="0 0 1200 14"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M 0 7 H 1200" />
          </svg>

          {PROCESS_PHASES.map((phase) => (
            <div className="phase-node" key={phase.num}>
              <span className="phase-num">{phase.num}</span>
              <h3>{phase.title}</h3>
              <span className="phase-dur">{phase.duration}</span>
              <p>{phase.description}</p>
              <div className="phase-deliverable">
                <em>You receive</em>
                <strong>{phase.deliverable}</strong>
                {phase.hasSampleReport ? (
                  <div style={{ marginTop: 8 }}>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={openSampleReport}
                      icon={<IconDoc />}
                    >
                      See a sample report
                    </Button>
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        <p className="process-note" data-reveal="">
          <IconClock />
          <span>
            Typical single-family replacement: days on site once scheduled. Your
            proposal carries the written timeline.
          </span>
        </p>
      </div>
    </section>
  );
}
