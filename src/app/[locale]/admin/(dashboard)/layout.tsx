import type { ReactNode } from 'react';
import { requireAdminSession } from '@/lib/auth';
import { isTursoConfigured } from '@/lib/env';
import { AdminShell } from '@/features/admin/components/AdminShell';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  await requireAdminSession(locale);

  return <AdminShell dbConnected={isTursoConfigured()}>{children}</AdminShell>;
}
