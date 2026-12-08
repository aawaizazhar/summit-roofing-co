'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function ChalkTimeline({
  children,
}: {
  children: React.ReactNode;
}) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-drawn');
      return;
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
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={timelineRef}
      className={`chalk-timeline${drawn ? ' is-drawn' : ''}`}
    >
      {children}
    </div>
  );
}
