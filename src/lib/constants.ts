export const DESIGN_TOKENS = {
  colors: {
    obsidian: '#0A0A0B',
    chalk: '#F7F6F2',
    acidLime: '#C6FF3D',
    oliveContrast: '#3F6212',
    surfaceDark: '#121215',
    surfaceLight: '#FFFFFF',
  },
  durations: {
    fast: 0.16,
    base: 0.32,
    slow: 0.64,
    preloaderMs: 950,
  },
  easings: {
    expoOut: [0.16, 1, 0.3, 1] as const,
    gsapOut: 'power3.out',
    gsapInOut: 'power2.inOut',
  },
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
  },
} as const;

export const STORAGE_KEYS = {
  cart: 'coachak-cart-v1',
  wishlist: 'coachak-wishlist-v1',
  ui: 'coachak-ui-v1',
  locale: 'NEXT_LOCALE',
} as const;
