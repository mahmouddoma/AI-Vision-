import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth.service';

export const accessGuard: CanActivateFn = async (route) => {
  const auth = inject(Auth);
  const router = inject(Router);
  await auth.initialize();
  if (!auth.enabled) return true;
  if (!auth.authenticated()) return router.parseUrl('/auth');
  if (route.data['administrator'] && !auth.administrator())
    return router.parseUrl('/auth?denied=true');
  return true;
};
