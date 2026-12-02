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
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 8 });
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className="group relative flex min-h-[300px] flex-col justify-end glow-card overflow-hidden rounded-[2rem] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 hover:border-[var(--accent-primary)] shadow-2xl shadow-black/10 transition-transform duration-150 ease-out sm:min-h-[360px] sm:p-10"
    >
      <h3 className="font-display-heading text-3xl font-bold tracking-tight sm:text-4xl text-[var(--text-primary)]">
        {title}
      </h3>
      <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">{description}</p>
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
      className="border-y border-[var(--border-hairline)] py-20 sm:py-32 lg:py-44"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
                {t('whyEyebrow')}
              </p>
              <h2
                data-heading
                className="font-display-heading mt-3 text-[clamp(2.1rem,5vw,4.5rem)] leading-[0.95] font-bold uppercase tracking-tight text-balance text-[var(--text-primary)]"
              >
                {t('whyTitle')}
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {pillars.map((pillar) => (
                <TiltCard
                  key={pillar.title}
                  title={pillar.title}
                  description={pillar.description}
                />
              ))}
            </div>
          </div>
          <div
            data-dumbbell-anchor
            aria-hidden="true"
            className="hidden min-h-[60vh] lg:col-span-5 lg:block"
          />
        </div>
      </div>
    </section>
  );
}
