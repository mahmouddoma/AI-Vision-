import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { RUNTIME_CONFIG } from '@core/config/runtime-config';
import { I18nService } from '@core/i18n/i18n.service';
import { AppContext } from '@core/state/app-context.service';
import { Setup } from './setup';

describe('Setup', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: RUNTIME_CONFIG,
          useValue: {
            apiBaseUrl: 'http://localhost:5080/api/v1',
            hubPath: 'http://localhost:5080/hubs/analytics',
            signalREnabled: false,
            refreshIntervalSeconds: 30,
          },
        },
        {
          provide: AppContext,
          useValue: {
            selectedSiteId: signal(''),
            site: signal(null),
            refresh: () => undefined,
          },
        },
      ],
    });
    TestBed.inject(I18nService).setLang('en');
  });

  it('renders onboarding steps and verification navigation cards', () => {
    const fixture = TestBed.createComponent(Setup);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Setup');
    expect(el.querySelector('a[href="/system-health"]')).toBeTruthy();
    expect(el.querySelector('a[href="/live"]')).toBeTruthy();
  });
});
