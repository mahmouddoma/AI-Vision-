import { Routes } from '@angular/router';

export const ALERTS_ROUTES: Routes = [
  {
    path: 'alerts',
    title: 'Alerts',
    loadComponent: () => import('./alert-list/alert-list').then((m) => m.Alerts),
  },
  {
    path: 'alerts/:id',
    title: 'Alert investigation',
    loadComponent: () => import('./alert-list/alert-list').then((m) => m.Alerts),
  },
  {
    path: 'alert-rules',
    title: 'Alert rules',
    loadComponent: () => import('./alert-rules/alert-rules').then((m) => m.Rules),
  },
  {
    path: 'alert-rules/new',
    title: 'Add rule',
    loadComponent: () => import('./rule-editor/rule-editor').then((m) => m.RuleEditor),
  },
  {
    path: 'alert-rules/:id/edit',
    title: 'Edit rule',
    loadComponent: () => import('./rule-editor/rule-editor').then((m) => m.RuleEditor),
  },
];
