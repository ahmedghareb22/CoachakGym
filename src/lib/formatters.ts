import type { Locale } from '@/types';

export function formatCurrency(amount: number, locale: Locale, currency = 'USD'): string {
  return new Intl.NumberFormat(locale === 'ar' ? 'ar-AE' : 'en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-US').format(value);
}

export function formatTime24ToDisplay(time24: string, locale: Locale): string {
  const [hoursStr, minutesStr] = time24.split(':');
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return time24;

  const date = new Date(2026, 0, 1, hours, minutes);
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-AE' : 'en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}
