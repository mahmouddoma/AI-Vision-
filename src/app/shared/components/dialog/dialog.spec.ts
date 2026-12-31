import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { Dialog } from './dialog';

describe('Dialog', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('infers contextual icon from title and blocks cancel while busy', () => {
    const fixture = TestBed.createComponent(Dialog);
    fixture.componentRef.setInput('title', 'Edit camera');
    fixture.componentRef.setInput('busy', true);
    fixture.detectChanges();

    expect(fixture.componentInstance.resolvedIcon()).toBe('camera');
    const cancelEvent = new Event('cancel', { cancelable: true });
    fixture.componentInstance.cancel(cancelEvent);
    expect(cancelEvent.defaultPrevented).toBe(true);
  });
});
