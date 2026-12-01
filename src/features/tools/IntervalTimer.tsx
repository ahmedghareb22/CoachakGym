'use client';

import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Timer, X } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useUiStore } from '@/lib/ui.store';
import type { Locale } from '@/types';

function playTone(freq: number) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  } catch {
    // Ignore audio context restrictions
  }
}

export function IntervalTimer() {
  const locale = useLocale() as Locale;
  const open = useUiStore((s) => s.hiitTimerOpen);
  const setOpen = useUiStore((s) => s.setHiitTimerOpen);

  const [workSec, setWorkSec] = useState(40);
  const [restSec, setRestSec] = useState(20);
  const [phase, setPhase] = useState<'work' | 'rest'>('work');
  const [secondsLeft, setSecondsLeft] = useState(40);
  const [round, setRound] = useState(1);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (phase === 'work') {
            playTone(520);
            setPhase('rest');
            return restSec;
          }
          playTone(840);
          setPhase('work');
          setRound((r) => r + 1);
          return workSec;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, phase, workSec, restSec]);

  const handleReset = () => {
    setRunning(false);
    setPhase('work');
    setRound(1);
    setSecondsLeft(workSec);
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={locale === 'ar' ? 'مؤقت التمرين' : 'Open HIIT Interval Timer'}
        className="fixed bottom-5 start-5 z-30 hidden h-11 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--text-primary)] shadow-lg transition-colors hover:bg-[var(--bg-surface-elevated)] cursor-pointer sm:inline-flex"
      >
        <Timer className="h-4 w-4 text-[var(--accent-text)]" />
        <span>{locale === 'ar' ? 'مؤقت HIIT' : 'HIIT Timer'}</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 start-5 z-40 w-72 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 shadow-2xl">
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2.5">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
          {locale === 'ar' ? 'مؤقت الجولات' : 'HIIT Timer'} · R{round}
        </span>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close timer"
          className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="my-4 flex items-baseline justify-between">
        <span className="text-xs font-bold uppercase text-[var(--accent-text)]">
          {phase === 'work' ? (locale === 'ar' ? 'عمل' : 'WORK') : locale === 'ar' ? 'راحة' : 'REST'}
        </span>
        <span className="font-mono text-4xl font-extrabold tabular-nums text-[var(--text-primary)]">
          {String(secondsLeft).padStart(2, '0')}s
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <label className="flex flex-col gap-1 text-[var(--text-muted)]">
          <span>Work (s)</span>
          <input
            type="number"
            min={10}
            max={120}
            value={workSec}
            onChange={(e) => {
              const v = Number(e.target.value) || 30;
              setWorkSec(v);
              if (!running && phase === 'work') setSecondsLeft(v);
            }}
            className="h-8 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 font-mono text-[var(--text-primary)]"
          />
        </label>
        <label className="flex flex-col gap-1 text-[var(--text-muted)]">
          <span>Rest (s)</span>
          <input
            type="number"
            min={5}
            max={90}
            value={restSec}
            onChange={(e) => setRestSec(Number(e.target.value) || 15)}
            className="h-8 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 font-mono text-[var(--text-primary)]"
          />
        </label>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md bg-[var(--accent-primary)] text-xs font-bold text-[var(--accent-ink)] cursor-pointer"
        >
          {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{running ? 'Pause' : 'Start'}</span>
        </button>
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset timer"
          className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-strong)] text-[var(--text-primary)] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
