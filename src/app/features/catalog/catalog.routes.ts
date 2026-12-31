import { Routes } from '@angular/router';

export const CATALOG_ROUTES: Routes = [
  ...(['sites', 'cameras', 'zones'] as const).map((kind) => ({
    path: `${kind}/:id`,
    title: 'Resource detail',
    data: { kind },
    loadComponent: () =>
      import('./resource-detail/resource-detail').then((m) => m.ResourceDetail),
  })),
  {
    path: 'live/zones/:id',
    title: 'Live zone',
    data: { kind: 'zones' },
    loadComponent: () =>
      import('./resource-detail/resource-detail').then((m) => m.ResourceDetail),
  },
  {
    path: 'analytics/zones/:id',
    title: 'Zone analytics',
    data: { kind: 'zones' },
    loadComponent: () =>
      import('./resource-detail/resource-detail').then((m) => m.ResourceDetail),
  },
  {
    path: 'sites',
    title: 'Sites',
    data: { kind: 'sites' },
    loadComponent: () => import('./catalog-list/catalog-list').then((m) => m.Catalog),
  },
  {
    path: 'cameras',
    title: 'Cameras',
    data: { kind: 'cameras' },
    loadComponent: () => import('./catalog-list/catalog-list').then((m) => m.Catalog),
  },
  {
    path: 'cameras/:cameraId/zones',
    title: 'Zones',
    data: { kind: 'zones' },
    loadComponent: () => import('./catalog-list/catalog-list').then((m) => m.Catalog),
  },
];
