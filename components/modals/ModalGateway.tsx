'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef } from 'react';
import { useSite } from '@/components/providers/SiteContext';

const ModalRoot = dynamic(() => import('@/components/modals/ModalRoot'), {
  loading: () => (
    <div className="modal-root" aria-hidden="false">
      <div className="modal-backdrop" />
    </div>
  ),
  ssr: false,
});

export default function ModalGateway() {
  const { modal } = useSite();
  const prevOpenRef = useRef(false);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (modal && !prevOpenRef.current) {
      lastFocusRef.current = document.activeElement as HTMLElement | null;
      prevOpenRef.current = true;
    } else if (!modal && prevOpenRef.current) {
      prevOpenRef.current = false;
      if (lastFocusRef.current && document.contains(lastFocusRef.current)) {
        lastFocusRef.current.focus();
      }
      lastFocusRef.current = null;
    }
  }, [modal]);

  if (!modal) return null;
  return <ModalRoot />;
}
