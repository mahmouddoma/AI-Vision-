import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { TitleStrategy, provideRouter, withInMemoryScrolling } from '@angular/router';
import { LocalizedTitle } from '@core/i18n/localized-title.strategy';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { Auth } from '@core/auth/auth.service';
import { authorizationInterceptor } from '@core/auth/auth.interceptor';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([authorizationInterceptor])),
    provideAppInitializer(() => inject(Auth).initialize()),
    { provide: TitleStrategy, useClass: LocalizedTitle },
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })),
  ],
};
