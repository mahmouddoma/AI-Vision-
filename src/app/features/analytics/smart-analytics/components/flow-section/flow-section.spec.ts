import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { FlowSection } from './flow-section';
import { FlowVm } from '../../smart-analytics.vm';

describe('FlowSection', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.inject(I18nService).setLang('en');
  });

  it('renders flow KPI strip and empty state when no zones are present', () => {
    const fixture = TestBed.createComponent(FlowSection);
    const vm: FlowVm = {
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
      filteredZones: [],
      avgArrivals: 12.4,
      avgDepartures: 10.2,
      netBalance: 2,
      peakZoneName: 'Main Hall',
      activeZone: null,
      activeZoneId: null,
      chartPoints: [],
      hasBuckets: false,
    };
    fixture.componentRef.setInput('vm', vm);
    fixture.componentRef.setInput('chart', { value: null, loading: false, error: null });
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('12.4');
    expect(text).toContain('Main Hall');
  });
});
