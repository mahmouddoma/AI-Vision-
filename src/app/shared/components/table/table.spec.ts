import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { Table } from './table';

describe('Table', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('renders a keyboard-focusable labelled scroll region', () => {
    const fixture = TestBed.createComponent(Table);
    fixture.componentRef.setInput('label', 'Sites');
    fixture.detectChanges();

    const region = (fixture.nativeElement as HTMLElement).querySelector('[role="region"]');
    expect(region?.getAttribute('aria-label')).toBe('Sites');
    expect(region?.getAttribute('tabindex')).toBe('0');
  });
});
