'use client';

import { usePathname } from 'next/navigation';
import React, { useEffect, useRef } from 'react';

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const lastAnimatedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (lastAnimatedPathRef.current === null) {
      lastAnimatedPathRef.current = pathname;
      return;
    }
    if (lastAnimatedPathRef.current === pathname) return;
    lastAnimatedPathRef.current = pathname;

    const el = containerRef.current;
    if (
      !el ||
      typeof el.animate !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    el.animate(
      [
        { opacity: 0.94, transform: 'translateY(5px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      {
        duration: 240,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    );
  }, [pathname]);

  return <div ref={containerRef}>{children}</div>;
}
