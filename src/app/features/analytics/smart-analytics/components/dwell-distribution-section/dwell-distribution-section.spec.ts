import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { DwellDistributionSection } from './dwell-distribution-section';
import { DwellVm } from '../../smart-analytics.vm';

describe('DwellDistributionSection', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.inject(I18nService).setLang('en');
  });

  it('renders dwell KPI summary and long-stay threshold', () => {
    const fixture = TestBed.createComponent(DwellDistributionSection);
    const vm: DwellVm = {
      report: {
        period: {
          sourceType: 'live',
          timeBasis: 'utc',
          interval: 'hour',
          timeZoneId: 'UTC',
          from: null,
          to: null,
          fromSourceTimeMs: null,
          toSourceTimeMs: null,
        },
        longStayThresholdSeconds: 600,
        evaluatedAtUtc: '2026-11-19T00:00:00Z',
        zones: [],
      },
      zones: [],
      threshold: 600,
      overallAvgDwell: 180,
      longestActive: 720,
      totalLongStay: 3,
      highestDwellZone: 'Lounge',
      activeZone: null,
      activeZoneId: null,
      histogramPoints: [],
      hasBins: false,
    };
    fixture.componentRef.setInput('vm', vm);
    fixture.componentRef.setInput('chart', { value: null, loading: false, error: null });
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('3m 0s');
    expect(text).toContain('Lounge');
  });
});
