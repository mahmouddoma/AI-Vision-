import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { Status } from './status';

describe('Status', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('maps known freshness and severity values to semantic tones and labels', () => {
    const fixture = TestBed.createComponent(Status);
    fixture.componentRef.setInput('value', 'Critical');
    fixture.detectChanges();

    const badge = (fixture.nativeElement as HTMLElement).querySelector('.status');
    expect(badge?.getAttribute('data-tone')).toBe('danger');
    expect(badge?.textContent).toContain('Critical');
  });

  it('falls back to neutral Unknown for empty values', () => {
    const fixture = TestBed.createComponent(Status);
    fixture.componentRef.setInput('value', null);
    fixture.detectChanges();

    const badge = (fixture.nativeElement as HTMLElement).querySelector('.status');
    expect(badge?.getAttribute('data-tone')).toBe('neutral');
    expect(badge?.textContent).toContain('Unknown');
  });
});
