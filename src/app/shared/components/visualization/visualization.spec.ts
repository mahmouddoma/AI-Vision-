import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { GaugeVisualization } from '@core/models';
import { VisualizationView } from './visualization';

describe('VisualizationView', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.inject(I18nService).setLang('en');
  });

  it('renders gauge values and computes warning/critical threshold colors', () => {
    const gauge: GaugeVisualization = {
      schemaVersion: 1,
      metricKey: 'utilization',
      title: 'Utilization',
      unit: '%',
      visualizationType: 'gauge',
      sourceType: 'live',
      timeBasis: 'utc',
      interval: 'hour',
      refreshSeconds: 30,
      period: {
        sourceType: 'live',
        timeBasis: 'utc',
        interval: 'hour',
        timeZoneId: 'UTC',
        from: '2026-11-01T00:00:00Z',
        to: '2026-11-01T01:00:00Z',
        fromSourceTimeMs: null,
        toSourceTimeMs: null,
      },
      quality: {
        provenance: 'Derived',
        sampleCount: 10,
        coveredSeconds: 600,
        coveragePercent: 100,
        gapCount: 0,
        resetCount: 0,
        baselineCount: 0,
        isPartial: false,
        isStale: false,
        warningCodes: [],
      },
      values: [
        {
          scope: { siteId: 's1', cameraId: 'c1', zoneId: 'z1' },
          label: 'Lobby',
          value: 92,
          minimum: 0,
          maximum: 100,
          quality: {
            provenance: 'Derived',
            sampleCount: 10,
            coveredSeconds: 600,
            coveragePercent: 100,
            gapCount: 0,
            resetCount: 0,
            baselineCount: 0,
            isPartial: false,
            isStale: false,
            warningCodes: [],
          },
          thresholds: [
            { label: 'Warning', value: 70 },
            { label: 'Critical', value: 90 },
          ],
        },
      ],
    };

    const fixture = TestBed.createComponent(VisualizationView);
    fixture.componentRef.setInput('value', gauge);
    fixture.detectChanges();

    const comp = fixture.componentInstance;
    expect(comp.gaugeColor(92, gauge.values[0].thresholds)).toBe('#ef4444');
    expect(comp.gaugeColor(75, gauge.values[0].thresholds)).toBe('#f59e0b');
    expect(comp.gaugeColor(40, gauge.values[0].thresholds)).toBe('#087f7b');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Lobby');
  });
});
