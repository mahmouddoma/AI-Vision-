import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RUNTIME_CONFIG } from '@core/config/runtime-config';
import { I18nService } from '@core/i18n/i18n.service';
import { AuthPage } from './auth-page';

describe('AuthPage', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: RUNTIME_CONFIG,
          useValue: {
            apiBaseUrl: 'http://localhost:5080/api/v1',
            hubPath: 'http://localhost:5080/hubs/analytics',
            signalREnabled: false,
            refreshIntervalSeconds: 30,
          },
        },
      ],
    });
    TestBed.inject(I18nService).setLang('en');
  });

  it('shows unconfigured notice when OIDC auth is disabled', () => {
    const fixture = TestBed.createComponent(AuthPage);
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'External authentication is not configured',
    );
  });
});
