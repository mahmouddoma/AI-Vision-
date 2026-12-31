import { Routes } from '@angular/router';

const SMART_SECTIONS = ['flow', 'congestion', 'distribution', 'quality', 'insights'] as const;
const LEGACY_TABS = ['rankings', 'traffic', 'occupancy', 'dwell', 'wrong-way', 'staff'] as const;

export const ANALYTICS_ROUTES: Routes = [
  ...SMART_SECTIONS.map((section) => ({
    path: `analytics/${section}`,
    title: `analytics.${section}`,
    data: { section },
    loadComponent: () =>
      import('./smart-analytics/smart-analytics').then((m) => m.SmartAnalytics),
  })),
  ...LEGACY_TABS.map((tab) => ({
    path: `analytics/${tab}`,
    title: 'Analytics',
    data: { tab },
    loadComponent: () => import('./analytics/analytics').then((m) => m.Analytics),
  })),
  {
    path: 'analytics',
    title: 'Analytics',
    loadComponent: () => import('./analytics/analytics').then((m) => m.Analytics),
  },
];
