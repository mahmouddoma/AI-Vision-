import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { RUNTIME_CONFIG } from '@core/config/runtime-config';
import { SmartApi } from '@core/http/smart-api.service';
import { I18nService } from '@core/i18n/i18n.service';
import { AppContext } from '@core/state/app-context.service';
import { SmartAnalytics } from './smart-analytics';

describe('SmartAnalytics', () => {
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
          provide: ActivatedRoute,
          useValue: {
            data: of({ section: 'flow' }),
            snapshot: {
              data: { section: 'flow' },
              queryParamMap: convertToParamMap({}),
              paramMap: convertToParamMap({}),
            },
          },
        },
        {
          provide: AppContext,
          useValue: {
            selectedSiteId: signal(''),
            sites: signal([]),
            sitesLoading: signal(true),
            site: signal(null),
            auth: { administrator: signal(true) },
          },
        },
        { provide: SmartApi, useValue: {} },
      ],
    });
    TestBed.inject(I18nService).setLang('en');
  });

  it('resolves section route data and icon for flow analytics', () => {
    const fixture = TestBed.createComponent(SmartAnalytics);
    fixture.detectChanges();

    expect(fixture.componentInstance.section()).toBe('flow');
    expect(fixture.componentInstance.sectionIcon()).toBe('chart');
  });
});
