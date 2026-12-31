import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { WrongWayReport } from '@core/models';
import { WrongWayTab } from './wrong-way-tab';

describe('WrongWayTab', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('renders wrong-way counters from report input', () => {
    const fixture = TestBed.createComponent(WrongWayTab);
    const report: WrongWayReport = {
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
      wrongWayIn: 4,
      wrongWayOut: 2,
      wrongWayEvents: 6,
      highestWrongWayZone: null,
      zones: [],
    };
    fixture.componentRef.setInput('report', report);
    fixture.detectChanges();

    expect(fixture.componentInstance.hasWrongWayData()).toBe(false);
  });
});
