'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from 'next-themes';
import { useLocale, useTranslations } from 'next-intl';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useUiStore } from '@/lib/ui.store';
import { getWebGLCapabilities } from './env';
import { StudioLights } from './lights';
import { Dumbbell } from './Dumbbell';
import { useDumbbellTimeline } from './useDumbbellTimeline';

const emptySubscribe = () => () => {};

export function DumbbellScene() {
  const { resolvedTheme } = useTheme();
  const locale = useLocale();
  const t = useTranslations('common');
  const isMobile = useIsMobile();
  const prefersReducedMotion = useReducedMotion();
  const repCount = useUiStore((s) => s.repCount);
  const incrementRepCount = useUiStore((s) => s.incrementRepCount);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [contextLost, setContextLost] = useState(false);
  const [showRepBadge, setShowRepBadge] = useState(false);

  const pointerRef = useRef({ x: 0, y: 0 });
  const hideTimerRef = useRef<number | null>(null);

  const isDark = resolvedTheme !== 'light';
  const isRtl = locale === 'ar';

  const capabilities = useMemo(
    () => (mounted ? getWebGLCapabilities() : { available: false, software: false }),
    [mounted]
  );
  const enabled =
    mounted &&
    capabilities.available &&
    !capabilities.software &&
    !contextLost &&
    !prefersReducedMotion;
  const targetRef = useDumbbellTimeline(isMobile, isRtl, enabled);

  useEffect(() => {
    if (!enabled) return;
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [enabled]);

  const handleRepTrigger = () => {
    incrementRepCount();
    setShowRepBadge(true);
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => setShowRepBadge(false), 2200);
  };

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        <Canvas
          style={{ pointerEvents: 'none' }}
          dpr={isMobile ? [1, 1.35] : [1, 1.75]}
          camera={{ position: [0, 0, 4.6], fov: 36 }}
          gl={{
            antialias: true,
            alpha: true,
            failIfMajorPerformanceCaveat: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={({ gl }) => {
            gl.debug.checkShaderErrors = false;
            if (gl.getContext().isContextLost()) {
              setContextLost(true);
              return;
            }
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setContextLost(true);
            });
            gl.domElement.addEventListener('webglcontextrestored', () => {
              setContextLost(false);
            });
          }}
        >
          <StudioLights isDark={isDark} />
          <Dumbbell
            isDark={isDark}
            isMobile={isMobile}
            targetRef={targetRef}
            pointerRef={pointerRef}
            onRepTrigger={handleRepTrigger}
          />
        </Canvas>
      </div>

      {showRepBadge && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-24 start-6 z-40 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] shadow-lg"
        >
          <span className="font-mono text-sm font-bold tabular-nums text-[var(--accent-text)]">
            {repCount}
          </span>{' '}
          {t('repsEasterEgg')}
        </div>
      )}
    </>
  );
}
