import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { CongestionSection } from './congestion-section';
import { CongestionVm } from '../../smart-analytics.vm';

describe('CongestionSection', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('formats threshold durations and renders peak utilization KPI', () => {
    const fixture = TestBed.createComponent(CongestionSection);
    const vm: CongestionVm = {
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
        zones: [],
      },
      zones: [],
      activeZone: null,
      activeZoneId: null,
      maxPeakUtil: 88.5,
      totalWarnSec: 125,
      totalCritSec: 45,
      effectiveActive: 1,
      historyItems: [],
      selectedEpisode: null,
    };
    fixture.componentRef.setInput('vm', vm);
    fixture.componentRef.setInput('chart', { value: null, loading: false, error: null });
    fixture.detectChanges();

    expect(fixture.componentInstance.formatSeconds(125)).toBe('2m 5s');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('88.5');
  });
});
