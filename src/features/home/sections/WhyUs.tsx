'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/motion/Reveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface TiltCardProps {
  title: string;
  description: string;
}

function TiltCard({ title, description }: TiltCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 8 });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-transform duration-150 ease-out"
    >
      <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{description}</p>
    </div>
  );
}

export function WhyUs() {
  const t = useTranslations('home');

  const pillars = [
    { title: t('why1Title'), description: t('why1Desc') },
    { title: t('why2Title'), description: t('why2Desc') },
    { title: t('why3Title'), description: t('why3Desc') },
    { title: t('why4Title'), description: t('why4Desc') },
  ];

  return (
    <section
      id="why-us"
      className="border-y border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
                {t('whyEyebrow')}
              </p>
              <h2 className="font-display-heading mt-3 text-4xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-5xl">
                {t('whyTitle')}
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {pillars.map((pillar) => (
                <TiltCard key={pillar.title} title={pillar.title} description={pillar.description} />
              ))}
            </div>
          </div>
          <div className="lg:col-span-5" />
        </div>
      </div>
    </section>
  );
}
