'use client';

import { usePathname } from 'next/navigation';
import React, { useEffect, useRef } from 'react';
import { SECTION_CODES } from '@/data/site-shell';
import { useActiveSection } from '@/components/providers/SiteContext';

const ROUTE_SHEETS: Array<[string, [string, string]]> = [
  ['/about', ['01', 'Company & Proof']],
  ['/storm-claims', ['04B', 'Storm Claims']],
  ['/services', ['04', 'Services']],
  ['/projects', ['05', 'Work']],
  ['/process', ['06', 'Process']],
  ['/materials', ['07', 'Materials']],
  ['/service-areas', ['09', 'Areas']],
  ['/faqs', ['10', 'Questions']],
  ['/free-estimate', ['11', 'Estimate']],
  ['/contact', ['12', 'Contact']],
];

export default function SheetFrame() {
  const pathname = usePathname();
  const { activeSection } = useActiveSection();
  const markerRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let raf = 0;
    const updateMarker = () => {
      raf = 0;
      if (window.innerWidth <= 720) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, (window.scrollY || 0) / maxScroll));
      // Roofline triangle runs from (2, 11) -> peak (34, 1) -> right eave (66, 11)
      const x = 2 + ratio * 64;
      const y = ratio <= 0.5 ? 11 - (ratio / 0.5) * 10 : 1 + ((ratio - 0.5) / 0.5) * 10;
      if (markerRef.current) {
        markerRef.current.setAttribute('cx', x.toFixed(1));
        markerRef.current.setAttribute('cy', y.toFixed(1));
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateMarker);
    };

    if ((window.scrollY || 0) > 0 && window.innerWidth > 720) {
      onScroll();
    } else if (markerRef.current) {
      markerRef.current.setAttribute('cx', '2');
      markerRef.current.setAttribute('cy', '11');
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  const routeEntry = ROUTE_SHEETS.find(([prefix]) =>
    pathname.startsWith(prefix),
  );
  const current =
    pathname === '/'
      ? SECTION_CODES[activeSection] || SECTION_CODES.top
      : routeEntry
        ? routeEntry[1]
        : SECTION_CODES.top;

  return (
    <>
      <div className="sheet-frame" aria-hidden="true" />
      <aside className="title-block" aria-hidden="true">
        <span className="tb-cell tb-code">S-{current[0]}</span>
        <span className="tb-cell tb-name">{current[1]}</span>
        <div className="tb-scale">
          <span>4:12 PITCH</span>
          <div className="tb-roof-track">
            <svg viewBox="0 0 68 13">
              <path
                d="M2 11 L34 1 L66 11"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                opacity="0.45"
              />
              <circle
                ref={markerRef}
                cx="2"
                cy="11"
                r="2.8"
                fill="#99441D"
              />
            </svg>
          </div>
        </div>
      </aside>
    </>
  );
}
