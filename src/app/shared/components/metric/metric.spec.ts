import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { Metric } from './metric';

describe('Metric', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('renders label, numeric value, icon, and detail with tone attribute', () => {
    const fixture = TestBed.createComponent(Metric);
    fixture.componentRef.setInput('label', 'Occupancy');
    fixture.componentRef.setInput('value', 42);
    fixture.componentRef.setInput('detail', 'Active zones');
    fixture.componentRef.setInput('icon', 'users');
    fixture.componentRef.setInput('tone', 'warning');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.metric')?.getAttribute('data-tone')).toBe('warning');
    expect(el.textContent).toContain('42');
    expect(el.textContent).toContain('Active zones');
    expect(el.querySelector('app-icon')).toBeTruthy();
  });
});
