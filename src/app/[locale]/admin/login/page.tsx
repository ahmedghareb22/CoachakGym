import { redirect } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getAdminSession, isAdminSetupRequired } from '@/lib/auth';
import { AdminLoginForm } from '@/features/admin/components/AdminLoginForm';

export const dynamic = 'force-dynamic';

export default async function AdminLoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const session = await getAdminSession();
  if (session) {
    redirect(`/${locale}/admin`);
  }

  const setupRequired = await isAdminSetupRequired();
  return <AdminLoginForm setupRequired={setupRequired} />;
}
