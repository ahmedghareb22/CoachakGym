'use client';

import { useTranslations } from 'next-intl';
import { Marquee } from '@/components/motion/Marquee';

export function MarqueeSection() {
  const t = useTranslations('marquee');
  return <Marquee text={t('items')} />;
}
