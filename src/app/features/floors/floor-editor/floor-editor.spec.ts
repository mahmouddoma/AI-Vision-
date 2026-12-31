import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { RUNTIME_CONFIG } from '@core/config/runtime-config';
import { SmartApi } from '@core/http/smart-api.service';
import { I18nService } from '@core/i18n/i18n.service';
import { FloorEditor } from './floor-editor';

describe('FloorEditor', () => {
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
            paramMap: of(convertToParamMap({ id: 'floor-1' })),
            snapshot: {
              data: { heatmap: false },
              paramMap: convertToParamMap({ id: 'floor-1' }),
              queryParamMap: convertToParamMap({}),
            },
          },
        },
        {
          provide: SmartApi,
          useValue: {
            floor: () =>
              of({
                id: 'floor-1',
                siteId: 'site-1',
                name: 'Ground Floor',
                description: null,
                displayOrder: 1,
                isActive: true,
                rowVersion: 'AQ==',
              }),
            layouts: () => of([]),
          },
        },
      ],
    });
    TestBed.inject(I18nService).setLang('en');
  });

  it('loads floor metadata and validates empty polygon state', () => {
    const fixture = TestBed.createComponent(FloorEditor);
    fixture.detectChanges();

    expect(fixture.componentInstance.id()).toBe('floor-1');
    expect(fixture.componentInstance.polygonError()).toContain('3 and 64');
  });
});
