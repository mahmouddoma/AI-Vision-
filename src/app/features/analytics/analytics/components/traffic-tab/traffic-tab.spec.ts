import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { idleSlice } from '@core/utils/report-request';
import { TrafficTab } from './traffic-tab';

describe('TrafficTab', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('reports hasTrafficData false when no traffic zones are loaded', () => {
    const fixture = TestBed.createComponent(TrafficTab);
    fixture.componentRef.setInput('trafficSlice', idleSlice());
    fixture.componentRef.setInput('trendsSlice', idleSlice());
    fixture.detectChanges();

    expect(fixture.componentInstance.hasTrafficData()).toBe(false);
  });
});
