import { Routes } from '@angular/router';

export const FLOORS_ROUTES: Routes = [
  {
    path: 'floors',
    title: 'Floors',
    loadComponent: () => import('./floor-list/floor-list').then((m) => m.Floors),
  },
  {
    path: 'sites/:siteId/floors',
    title: 'Floors',
    loadComponent: () => import('./floor-list/floor-list').then((m) => m.Floors),
  },
  {
    path: 'floors/:id/editor',
    title: 'Polygon editor',
    loadComponent: () => import('./floor-editor/floor-editor').then((m) => m.FloorEditor),
  },
  {
    path: 'floors/:id/heatmap',
    title: 'Floor heatmap',
    data: { heatmap: true },
    loadComponent: () => import('./floor-editor/floor-editor').then((m) => m.FloorEditor),
  },
];
