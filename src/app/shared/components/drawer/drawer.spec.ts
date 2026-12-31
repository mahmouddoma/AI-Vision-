import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { Drawer } from './drawer';

describe('Drawer', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('resolves contextual icon and emits closed when close button is clicked', () => {
    const fixture = TestBed.createComponent(Drawer);
    fixture.componentRef.setInput('title', 'Congestion episode');
    let closed = false;
    fixture.componentInstance.closed.subscribe(() => (closed = true));
    fixture.detectChanges();

    expect(fixture.componentInstance.resolvedIcon()).toBe('warning');
    const closeBtn = (fixture.nativeElement as HTMLElement).querySelector(
      '.dialog-close-btn',
    ) as HTMLButtonElement;
    closeBtn.click();
    expect(closed).toBe(true);
  });
});
