import type { EnvStatusItem } from '@/lib/env';
import type { AdminSettings, OrderRecord, OrderStatus } from '@/types';

export interface AdminNavItem {
  key: 'overview' | 'orders' | 'products' | 'settings';
  href: string;
}

export interface AdminSettingsViewData {
  settings: AdminSettings;
  envStatus: EnvStatusItem[];
  dbConnected: boolean;
}

export interface AdminOrdersPageData {
  dbConnected: boolean;
  orders: OrderRecord[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  activeStatus: OrderStatus | 'all';
}
