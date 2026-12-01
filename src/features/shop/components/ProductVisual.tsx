'use client';

import { useState } from 'react';
import Image from 'next/image';
import { SITE_IMAGES } from '@/data/assets';
import { cn } from '@/lib/utils';
import type { ProductVisualKind } from '@/types';

interface ProductVisualProps {
  kind: ProductVisualKind;
  alt: string;
  imageUrl?: string;
  className?: string;
  priority?: boolean;
}

export function ProductVisual({
  kind,
  alt,
  imageUrl,
  className,
  priority = false,
}: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <div className={cn('relative h-full w-full overflow-hidden bg-[#131316]', className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (kind === 'dumbbell-photo') {
    return (
      <div className={cn('relative h-full w-full overflow-hidden bg-[#131316]', className)}>
        <Image
          src={SITE_IMAGES.dumbbell}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={priority}
          referrerPolicy="no-referrer"
          className="object-cover"
        />
      </div>
    );
  }

  if (kind === 'apparel-photo') {
    return (
      <div className={cn('relative h-full w-full overflow-hidden bg-[#131316]', className)}>
        <Image
          src={SITE_IMAGES.apparel}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={priority}
          referrerPolicy="no-referrer"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        'relative flex h-full w-full items-center justify-center overflow-hidden bg-[#141418] p-6',
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 45%, rgba(198,255,61,0.22), transparent 65%)',
        }}
      />
      {kind === 'belt-svg' && (
        <svg viewBox="0 0 240 180" className="h-4/5 w-4/5" fill="none">
          <ellipse cx="120" cy="95" rx="78" ry="42" stroke="#3F3F46" strokeWidth="18" />
          <ellipse cx="120" cy="95" rx="78" ry="42" stroke="#18181B" strokeWidth="14" />
          <rect x="34" y="77" width="32" height="36" rx="4" fill="#27272A" stroke="#C6FF3D" strokeWidth="2.5" />
          <line x1="50" y1="77" x2="50" y2="113" stroke="#A1A1AA" strokeWidth="3" />
          <circle cx="176" cy="95" r="2.5" fill="#C6FF3D" />
          <circle cx="186" cy="95" r="2.5" fill="#C6FF3D" />
        </svg>
      )}
      {kind === 'shaker-svg' && (
        <svg viewBox="0 0 200 220" className="h-4/5 w-4/5" fill="none">
          <rect x="66" y="48" width="68" height="140" rx="10" fill="#27272A" stroke="#52525B" strokeWidth="2" />
          <rect x="62" y="34" width="76" height="18" rx="4" fill="#18181B" stroke="#C6FF3D" strokeWidth="2" />
          <path d="M84 34V22H116V34" stroke="#A1A1AA" strokeWidth="4" strokeLinecap="round" />
          <line x1="78" y1="88" x2="94" y2="88" stroke="#71717A" strokeWidth="2" />
          <line x1="78" y1="108" x2="90" y2="108" stroke="#71717A" strokeWidth="2" />
          <line x1="78" y1="128" x2="94" y2="128" stroke="#71717A" strokeWidth="2" />
          <line x1="78" y1="148" x2="90" y2="148" stroke="#C6FF3D" strokeWidth="2.5" />
        </svg>
      )}
      {kind === 'bands-svg' && (
        <svg viewBox="0 0 240 180" className="h-4/5 w-4/5" fill="none">
          <rect x="40" y="48" width="160" height="22" rx="11" fill="#27272A" stroke="#52525B" strokeWidth="2" />
          <rect x="40" y="80" width="160" height="22" rx="11" fill="#3F3F46" stroke="#A1A1AA" strokeWidth="2" />
          <rect x="40" y="112" width="160" height="22" rx="11" fill="#18181B" stroke="#C6FF3D" strokeWidth="2.5" />
          <line x1="65" y1="59" x2="175" y2="59" stroke="#71717A" strokeDasharray="6 6" strokeWidth="2" />
          <line x1="65" y1="123" x2="175" y2="123" stroke="#C6FF3D" strokeDasharray="6 6" strokeWidth="2" />
        </svg>
      )}
      {kind === 'gloves-svg' && (
        <svg viewBox="0 0 220 180" className="h-4/5 w-4/5" fill="none">
          <path
            d="M72 48C72 40 84 40 84 48V74H92V44C92 36 104 36 104 44V74H112V44C112 36 124 36 124 44V74H132V52C132 44 144 44 144 52V118C144 134 132 146 112 146H92C76 146 66 134 66 116V84L54 96C48 102 40 94 46 86L72 58V48Z"
            fill="#27272A"
            stroke="#52525B"
            strokeWidth="2.5"
          />
          <rect x="70" y="122" width="70" height="16" rx="3" fill="#18181B" stroke="#C6FF3D" strokeWidth="2" />
        </svg>
      )}
      {kind === 'mat-svg' && (
        <svg viewBox="0 0 240 180" className="h-4/5 w-4/5" fill="none">
          <rect x="34" y="42" width="172" height="96" rx="8" fill="#27272A" stroke="#52525B" strokeWidth="2" />
          <line x1="120" y1="54" x2="120" y2="126" stroke="#C6FF3D" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="54" y1="90" x2="186" y2="90" stroke="#71717A" strokeWidth="1.5" />
          <circle cx="120" cy="90" r="14" stroke="#C6FF3D" strokeWidth="1.5" />
        </svg>
      )}
      {kind === 'wraps-svg' && (
        <svg viewBox="0 0 220 180" className="h-4/5 w-4/5" fill="none">
          <circle cx="84" cy="92" r="34" fill="#27272A" stroke="#52525B" strokeWidth="10" />
          <circle cx="84" cy="92" r="24" stroke="#C6FF3D" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="144" cy="92" r="34" fill="#18181B" stroke="#3F3F46" strokeWidth="10" />
          <circle cx="144" cy="92" r="24" stroke="#C6FF3D" strokeWidth="2" strokeDasharray="5 5" />
        </svg>
      )}
    </div>
  );
}
