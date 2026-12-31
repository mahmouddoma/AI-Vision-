import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { Pagination } from './pagination';

describe('Pagination', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('disables previous on first page and emits next page number on click', () => {
    const fixture = TestBed.createComponent(Pagination);
    fixture.componentRef.setInput('total', 45);
    fixture.componentRef.setInput('page', 1);
    fixture.componentRef.setInput('pages', 3);
    let nextPage: number | null = null;
    fixture.componentInstance.changed.subscribe((p) => (nextPage = p));
    fixture.detectChanges();

    const buttons = (fixture.nativeElement as HTMLElement).querySelectorAll('button');
    expect(buttons[0].disabled).toBe(true);
    expect(buttons[1].disabled).toBe(false);
    buttons[1].click();
    expect(nextPage).toBe(2);
  });
});
