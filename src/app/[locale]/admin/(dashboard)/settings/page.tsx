import { setRequestLocale } from 'next-intl/server';
import { getAdminSettingsViewData } from '@/features/admin/queries';
import { requireAdminSession } from '@/lib/auth';
import { SettingsManager } from '@/features/admin/components/SettingsManager';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireAdminSession(locale);

  const data = await getAdminSettingsViewData();

  return <SettingsManager initialSettings={data.settings} envStatus={data.envStatus} />;
}
