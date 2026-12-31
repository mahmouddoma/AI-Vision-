import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { idleSlice } from '@core/utils/report-request';
import { DwellTab } from './dwell-tab';

describe('DwellTab', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('computes empty dwellPoints when dwellSlice has no data', () => {
    const fixture = TestBed.createComponent(DwellTab);
    fixture.componentRef.setInput('dwellSlice', idleSlice());
    fixture.detectChanges();

    expect(fixture.componentInstance.dwellPoints()).toEqual([]);
  });
});
