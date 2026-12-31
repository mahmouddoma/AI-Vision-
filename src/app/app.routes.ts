import { Routes } from '@angular/router';
import { accessGuard } from '@core/auth/access.guard';
import { ALERTS_ROUTES } from '@features/alerts/alerts.routes';
import { ANALYTICS_ROUTES } from '@features/analytics/analytics.routes';
import { CATALOG_ROUTES } from '@features/catalog/catalog.routes';
import { FLOORS_ROUTES } from '@features/floors/floors.routes';
import { SESSIONS_ROUTES } from '@features/sessions/sessions.routes';

const featureRoutes: Routes = [
  {
    path: 'auth',
    title: 'Account access',
    loadComponent: () => import('@features/auth/auth-page/auth-page').then((m) => m.AuthPage),
  },
  {
    path: 'auth/callback',
    title: 'Account access',
    loadComponent: () => import('@features/auth/auth-page/auth-page').then((m) => m.AuthPage),
  },
  {
    path: 'setup',
    title: 'Setup',
    loadComponent: () => import('@features/setup/setup').then((m) => m.Setup),
  },
  {
    path: 'system-health',
    title: 'System health',
    loadComponent: () =>
      import('@features/system/system-health/system-health').then((m) => m.SystemHealth),
  },
  ...CATALOG_ROUTES,
  ...FLOORS_ROUTES,
  ...ALERTS_ROUTES,
  ...ANALYTICS_ROUTES,
  {
    path: '',
    title: 'Overview',
    loadComponent: () => import('@features/overview/overview').then((m) => m.Overview),
  },
  {
    path: 'live',
    title: 'Live monitoring',
    loadComponent: () =>
      import('@features/live/live-monitoring/live-monitoring').then((m) => m.Live),
  },
  {
    path: 'live/:cameraId',
    title: 'Camera detail',
    loadComponent: () =>
      import('@features/live/live-monitoring/live-monitoring').then((m) => m.Live),
  },
  ...SESSIONS_ROUTES,
  {
    path: '**',
    title: 'Page not found',
    loadComponent: () => import('@features/not-found/not-found').then((m) => m.NotFound),
  },
];

export const routes: Routes = featureRoutes.map((route) => {
  if (route.path?.startsWith('auth') || route.path === '**') return route;
  const path = route.path ?? '';
  const smart = ['flow', 'congestion', 'distribution', 'quality', 'insights'].some(
    (section) => path === `analytics/${section}`,
  );
  const administrator =
    path === '' ||
    path === 'setup' ||
    path === 'system-health' ||
    path.startsWith('live') ||
    path.startsWith('cameras') ||
    path.startsWith('zones') ||
    (path.startsWith('sites') && !path.endsWith('/floors')) ||
    path.startsWith('sessions') ||
    (path.startsWith('analytics') && !smart);
  return { ...route, data: { ...route.data, administrator }, canActivate: [accessGuard] };
});
