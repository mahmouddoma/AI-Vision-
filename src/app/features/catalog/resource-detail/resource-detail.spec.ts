import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { EMPTY, of } from 'rxjs';
import { RUNTIME_CONFIG } from '@core/config/runtime-config';
import { I18nService } from '@core/i18n/i18n.service';
import { Realtime } from '@core/state/realtime.service';
import { ResourceDetail } from './resource-detail';

describe('ResourceDetail', () => {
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
        { provide: Realtime, useValue: { feed: () => EMPTY } },
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ id: 'site-1' })),
            snapshot: {
              data: { kind: 'sites' },
              paramMap: convertToParamMap({ id: 'site-1' }),
            },
          },
        },
      ],
    });
    TestBed.inject(I18nService).setLang('en');
  });

  it('resolves resource kind, icon, and route identifier', () => {
    const fixture = TestBed.createComponent(ResourceDetail);
    fixture.detectChanges();

    expect(fixture.componentInstance.kind).toBe('sites');
    expect(fixture.componentInstance.kindIcon()).toBe('building');
    expect(fixture.componentInstance.id()).toBe('site-1');
  });
});
