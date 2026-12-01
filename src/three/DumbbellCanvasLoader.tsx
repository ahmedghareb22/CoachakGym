'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { retryImport } from '@/lib/retryImport';
import { ClientErrorBoundary } from '@/components/ui/ClientErrorBoundary';

const FallbackNull = () => null;

const DynamicDumbbellScene = dynamic(
  () =>
    retryImport(() => import('./DumbbellScene').then((mod) => mod.DumbbellScene), 3, 450).catch(
      () => FallbackNull
    ),
  {
    ssr: false,
    loading: () => null,
  }
);

export function DumbbellCanvasLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 80);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready) return null;

  return (
    <ClientErrorBoundary fallback={null}>
      <DynamicDumbbellScene />
    </ClientErrorBoundary>
  );
}
