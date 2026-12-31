import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { from, switchMap } from 'rxjs';
import { RUNTIME_CONFIG } from '@core/config/runtime-config';
import { Auth } from './auth.service';

export const authorizationInterceptor: HttpInterceptorFn = (request, next) => {
  const auth = inject(Auth);
  const config = inject(RUNTIME_CONFIG);
  if (!auth.enabled || !request.url.startsWith(config.apiBaseUrl + '/')) return next(request);
  return from(auth.token()).pipe(
    switchMap((token) =>
      next(token ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : request),
    ),
  );
};
