'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSite } from '@/components/providers/SiteContext';

export function FooterReferencesLink() {
  const pathname = usePathname();
  const { openEstimateSheet } = useSite();

  return (
    <Link
      href="/free-estimate?intent=references"
      onClick={(e) => {
        if (pathname === '/') {
          e.preventDefault();
          openEstimateSheet({ intent: 'references' });
        }
      }}
    >
      Request References
    </Link>
  );
}

export function FooterLegalButtons() {
  const { openLegalSheet } = useSite();

  return (
    <span className="fb-links">
      <button type="button" onClick={() => openLegalSheet('privacy')}>
        Privacy
      </button>
      <button type="button" onClick={() => openLegalSheet('terms')}>
        Terms
      </button>
      <button type="button" onClick={() => openLegalSheet('notice')}>
        Demo Notice
      </button>
    </span>
  );
}
