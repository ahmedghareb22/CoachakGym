import type { NavItem } from '@/types';

export const primaryNavItems: NavItem[] = [
  {
    key: 'about',
    href: '/about',
    label: { en: 'About', ar: 'عن النادي' },
  },
  {
    key: 'plans',
    href: '/plans',
    label: { en: 'Plans', ar: 'الاشتراكات' },
  },
  {
    key: 'shop',
    href: '/shop',
    label: { en: 'Shop', ar: 'المتجر' },
  },
  {
    key: 'locations',
    href: '/locations',
    label: { en: 'Locations', ar: 'الفروع' },
  },
  {
    key: 'contact',
    href: '/contact',
    label: { en: 'Contact', ar: 'تواصل معنا' },
  },
];

export const footerNavItems: NavItem[] = [
  ...primaryNavItems,
  {
    key: 'media',
    href: '/media',
    label: { en: 'Media', ar: 'الوسائط' },
  },
];
