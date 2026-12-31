import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { StateView } from './state-view';

describe('StateView', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.inject(I18nService).setLang('en');
  });

  it('renders busy skeleton while loading', () => {
    const fixture = TestBed.createComponent(StateView);
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();

    const loading = (fixture.nativeElement as HTMLElement).querySelector('[role="status"]');
    expect(loading?.getAttribute('aria-busy')).toBe('true');
  });

  it('renders actionable error state and emits retry', () => {
    const fixture = TestBed.createComponent(StateView);
    let retried = false;
    fixture.componentInstance.retry.subscribe(() => (retried = true));
    fixture.componentRef.setInput('error', {
      status: 503,
      title: 'Unable to load data',
      message: 'Backend unavailable',
      traceId: 'trace-123',
      conflict: false,
      fields: {},
    });
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('trace-123');
    (el.querySelector('button') as HTMLButtonElement).click();
    expect(retried).toBe(true);
  });
});
