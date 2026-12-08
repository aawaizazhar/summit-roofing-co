'use client';

import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { SITE_INFO } from '@/data/site-shell';
import { useSite } from '@/components/providers/SiteContext';
import { ButtonLink } from '@/components/ui/Button';
import { IconArrowUp, IconPhone } from '@/components/ui/SummitIcons';

export default function MobileStickyBar() {
  const pathname = usePathname();
  const { toastMessage, openEstimateSheet } = useSite();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop((window.scrollY || 0) > 800);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <>
      <div className="mobile-cta" id="mobileCta">
        <ButtonLink
          variant="phone"
          size="sm"
          href={SITE_INFO.phoneHref}
          icon={<IconPhone />}
        >
          Call
        </ButtonLink>
        <ButtonLink
          variant="primary"
          size="sm"
          block
          href="/free-estimate"
          onClick={(e) => {
            if (pathname === '/') {
              e.preventDefault();
              openEstimateSheet();
            }
          }}
        >
          Request a Free Estimate
        </ButtonLink>
      </div>

      <button
        type="button"
        className={`to-top${showTop ? ' show' : ''}`}
        id="toTop"
        aria-label="Back to top"
        onClick={handleToTop}
      >
        <IconArrowUp />
      </button>

      <div
        className={`toast${toastMessage ? ' show' : ''}`}
        id="toast"
        role="status"
        aria-live="polite"
      >
        {toastMessage || ''}
      </div>
    </>
  );
}
