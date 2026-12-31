import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { InsightsSection } from './insights-section';
import { InsightsVm } from '../../smart-analytics.vm';

describe('InsightsSection', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.inject(I18nService).setLang('en');
  });

  it('renders severity counts and empty insights state when list is empty', () => {
    const fixture = TestBed.createComponent(InsightsSection);
    const quality = {
      provenance: 'Derived',
      sampleCount: 10,
      coveredSeconds: 300,
      coveragePercent: 95,
      gapCount: 0,
      resetCount: 0,
      baselineCount: 0,
      isPartial: false,
      isStale: false,
      warningCodes: [],
    };
    const vm: InsightsVm = {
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
        quality,
        items: [],
      },
      items: [],
      filteredItems: [],
      totalCount: 0,
      criticalCount: 0,
      warningCount: 0,
      infoCount: 0,
      coveragePercent: 95,
      quality,
      selectedInsight: null,
      hasItems: false,
    };
    fixture.componentRef.setInput('vm', vm);
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).querySelector('app-state')).toBeTruthy();
  });
});
