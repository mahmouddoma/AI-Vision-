import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { SmartDetailDrawer } from './smart-detail-drawer';

describe('SmartDetailDrawer', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.inject(I18nService).setLang('en');
  });

  it('renders drawer shell and emits closed event', () => {
    const fixture = TestBed.createComponent(SmartDetailDrawer);
    let closed = false;
    fixture.componentInstance.closed.subscribe(() => (closed = true));
    fixture.detectChanges();

    const closeBtn = (fixture.nativeElement as HTMLElement).querySelector(
      '.dialog-close-btn',
    ) as HTMLButtonElement;
    closeBtn.click();
    expect(closed).toBe(true);
  });
});
