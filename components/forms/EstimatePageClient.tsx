'use client';

import { useSearchParams } from 'next/navigation';
import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import EstimateFlow from '@/components/forms/EstimateFlow';

function EstimateSearchParamsSync({
  onSync,
}: {
  onSync: (params: Record<string, string>, key: string) => void;
}) {
  const searchParams = useSearchParams();
  const queryKey = searchParams.toString();
  const hadParamsRef = useRef(false);

  useEffect(() => {
    if (!queryKey && !hadParamsRef.current) return;
    const next: Record<string, string> = {};
    if (queryKey) {
      hadParamsRef.current = true;
      searchParams.forEach((value, key) => {
        next[key] = value;
      });
    } else {
      hadParamsRef.current = false;
    }
    onSync(next, queryKey);
  }, [queryKey, searchParams, onSync]);

  return null;
}

export default function EstimatePageClient() {
  const [synced, setSynced] = useState<{
    params: Record<string, string>;
    key: string;
  } | null>(null);

  const handleSync = useCallback(
    (params: Record<string, string>, key: string) => {
      setSynced({ params, key });
    },
    [],
  );

  return (
    <>
      <Suspense fallback={null}>
        <EstimateSearchParamsSync onSync={handleSync} />
      </Suspense>
      <EstimateFlow
        standalone
        syncedParams={synced?.params}
        syncedKey={synced?.key}
      />
    </>
  );
}
