import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { RUNTIME_CONFIG } from '@core/config/runtime-config';
import { I18nService } from '@core/i18n/i18n.service';
import { AppContext } from '@core/state/app-context.service';
import { Sessions } from './session-list';

describe('Sessions', () => {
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
            selectedSiteId: signal('site-1'),
            site: signal(null),
          },
        },
      ],
    });
    TestBed.inject(I18nService).setLang('en');
  });

  it('initializes with default pagination and empty source filter', () => {
    const fixture = TestBed.createComponent(Sessions);
    fixture.detectChanges();

    expect(fixture.componentInstance.page()).toBe(1);
    expect(fixture.componentInstance.source()).toBe('');
  });
});
