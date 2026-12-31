import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { idleSlice } from '@core/utils/report-request';
import { OccupancyTab } from './occupancy-tab';

describe('OccupancyTab', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('emits targeted peaks retry when Peak Hours fails independently', () => {
    const fixture = TestBed.createComponent(OccupancyTab);
    let retriedKey: string | null = null;
    fixture.componentInstance.retry.subscribe((k) => (retriedKey = k));
    fixture.componentRef.setInput('occupancySlice', idleSlice());
    fixture.componentRef.setInput('utilizationSlice', idleSlice());
    fixture.componentRef.setInput('peaksSlice', {
      ...idleSlice(),
      status: 'error',
      error: { title: 'Unable to load data', message: 'Timeout', conflict: false, fields: {} },
    });
    fixture.detectChanges();

    (fixture.nativeElement as HTMLElement).querySelector('[data-testid="peaks-error"] button')?.dispatchEvent(new Event('click'));
    expect(retriedKey).toBe('peaks');
  });
});
