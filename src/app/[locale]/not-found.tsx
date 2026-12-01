import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/Button';

export default function LocaleNotFound() {
  const t = useTranslations('notFound');

  return (
    <section className="mx-auto flex max-w-3xl flex-col items-start gap-6 px-4 py-28 sm:px-6 lg:px-8">
      <p className="font-mono text-sm font-bold text-[var(--accent-text)]">404</p>
      <h1 className="font-display-heading text-5xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-6xl">
        {t('title')}
      </h1>
      <p className="text-base text-[var(--text-secondary)]">{t('copy')}</p>
      <Link href="/">
        <Button size="lg">{t('cta')}</Button>
      </Link>
    </section>
  );
}
