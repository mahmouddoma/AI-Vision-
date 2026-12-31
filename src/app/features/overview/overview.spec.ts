import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { BehaviorSubject, Subject } from 'rxjs';
import { RUNTIME_CONFIG } from '@core/config/runtime-config';
import { I18nService } from '@core/i18n/i18n.service';
import { FeedState } from '@core/models';
import { AppContext } from '@core/state/app-context.service';
import { Realtime } from '@core/state/realtime.service';
import { Overview } from './overview';

describe('Overview', () => {
  beforeEach(() => {
    const feed$ = new BehaviorSubject<FeedState>({
      cameras: [],
      loading: false,
      error: null,
      refreshedAt: null,
    });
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
            sites: signal([
              {
                id: 'site-1',
                name: 'Main Site',
                code: 'MAIN',
                description: null,
                timeZoneId: 'UTC',
                isActive: true,
                createdAtUtc: '2026-11-19T00:00:00Z',
                updatedAtUtc: '2026-11-19T00:00:00Z',
                rowVersion: 'AQ==',
              },
            ]),
            sitesLoading: signal(false),
            sitesError: signal(null),
            site: signal(null),
            monitoring: signal(null),
            monitoringError: signal(null),
            monitoringLoading: signal(false),
            auth: { administrator: signal(true) },
            refresh: () => undefined,
          },
        },
        {
          provide: Realtime,
          useValue: {
            mode: signal('Polling'),
            summaries: new Subject<void>(),
            watch: () => feed$.asObservable(),
          },
        },
      ],
    });
    TestBed.inject(I18nService).setLang('en');
  });

  it('creates Overview workspace component with live occupancy summary', () => {
    const fixture = TestBed.createComponent(Overview);
    fixture.detectChanges();

    expect(fixture.componentInstance.occupancySummary().status).toBe('unavailable');
    expect((fixture.nativeElement as HTMLElement).querySelector('app-report-filters')).toBeTruthy();
  });
});
