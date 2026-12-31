import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { RUNTIME_CONFIG } from '@core/config/runtime-config';
import { I18nService } from '@core/i18n/i18n.service';
import { AppContext } from '@core/state/app-context.service';
import { SessionDetail } from './session-detail';

describe('SessionDetail', () => {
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
            paramMap: of(convertToParamMap({ id: 'session-1' })),
            snapshot: {
              paramMap: convertToParamMap({ id: 'session-1' }),
              queryParamMap: convertToParamMap({}),
            },
          },
        },
        {
          provide: AppContext,
          useValue: {
            selectedSiteId: signal('site-1'),
            site: signal(null),
            sitesLoading: signal(true),
            auth: { administrator: signal(true) },
          },
        },
      ],
    });
    TestBed.inject(I18nService).setLang('en');
  });

  it('starts in loading state while fetching the session record', () => {
    const fixture = TestBed.createComponent(SessionDetail);
    fixture.detectChanges();

    expect(fixture.componentInstance.loading()).toBe(true);
    expect(fixture.componentInstance.session()).toBeNull();
  });
});
