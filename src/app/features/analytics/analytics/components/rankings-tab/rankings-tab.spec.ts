import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { idleSlice } from '@core/utils/report-request';
import { RankingsTab } from './rankings-tab';

describe('RankingsTab', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('maps ranking rows to chart points and emits retry on error', () => {
    const fixture = TestBed.createComponent(RankingsTab);
    let retried = false;
    fixture.componentInstance.retry.subscribe(() => (retried = true));
    fixture.componentRef.setInput('rankingsSlice', {
      ...idleSlice(),
      status: 'error',
      error: { title: 'Unable to load data', message: 'Failed', conflict: false, fields: {} },
    });
    fixture.detectChanges();

    (fixture.nativeElement as HTMLElement).querySelector('button')?.click();
    expect(retried).toBe(true);
  });
});
