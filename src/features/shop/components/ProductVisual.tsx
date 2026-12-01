'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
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

const VISUAL_KIND_IMAGES: Record<ProductVisualKind, StaticImageData> = {
  'dumbbell-photo': SITE_IMAGES.dumbbell,
  'apparel-photo': SITE_IMAGES.apparel,
  'kettlebell-photo': SITE_IMAGES.kettlebell,
  'belt-svg': SITE_IMAGES.belt,
  'shaker-svg': SITE_IMAGES.shaker,
  'bands-svg': SITE_IMAGES.bands,
  'gloves-svg': SITE_IMAGES.glovesWraps,
  'wraps-svg': SITE_IMAGES.glovesWraps,
  'mat-svg': SITE_IMAGES.mat,
};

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

  const studioPhoto = VISUAL_KIND_IMAGES[kind] ?? SITE_IMAGES.dumbbell;

  return (
    <div className={cn('relative h-full w-full overflow-hidden bg-[#131316]', className)}>
      <Image
        src={studioPhoto}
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
