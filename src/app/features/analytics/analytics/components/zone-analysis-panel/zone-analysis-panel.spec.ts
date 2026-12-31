import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { idleSlice } from '@core/utils/report-request';
import { ZoneAnalysisPanel } from './zone-analysis-panel';

describe('ZoneAnalysisPanel', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('emits closed when the close button is clicked', () => {
    const fixture = TestBed.createComponent(ZoneAnalysisPanel);
    let closed = false;
    fixture.componentInstance.closed.subscribe(() => (closed = true));
    fixture.componentRef.setInput('zoneSummarySlice', idleSlice());
    fixture.componentRef.setInput('zoneSeriesSlice', idleSlice());
    fixture.detectChanges();

    (fixture.nativeElement as HTMLElement).querySelector('.icon-button')?.dispatchEvent(new Event('click'));
    expect(closed).toBe(true);
  });
});
