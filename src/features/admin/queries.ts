import 'server-only';
import { getAdminSettings } from '@/db/queries/settings';
import { getEnvStatus, isTursoConfigured } from '@/lib/env';
import type { AdminSettingsViewData } from './types';

export async function getAdminSettingsViewData(): Promise<AdminSettingsViewData> {
  const [settings, envStatus] = await Promise.all([
    getAdminSettings(),
    Promise.resolve(getEnvStatus()),
  ]);

  return {
    settings,
    envStatus,
    dbConnected: isTursoConfigured(),
  };
}
