import { Routes } from '@angular/router';

export const SESSIONS_ROUTES: Routes = [
  {
    path: 'sessions',
    title: 'Sessions',
    loadComponent: () => import('./session-list/session-list').then((m) => m.Sessions),
  },
  {
    path: 'sessions/:id',
    title: 'Session report',
    loadComponent: () => import('./session-detail/session-detail').then((m) => m.SessionDetail),
  },
];
