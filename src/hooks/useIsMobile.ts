'use client';

import { useMediaQuery } from './useMediaQuery';
import { DESIGN_TOKENS } from '@/lib/constants';

export function useIsMobile(): boolean {
  return useMediaQuery(`(max-width: ${DESIGN_TOKENS.breakpoints.md - 1}px)`);
}
