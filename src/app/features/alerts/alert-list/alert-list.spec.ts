import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EMPTY, of } from 'rxjs';
import { SmartApi } from '@core/http/smart-api.service';
import { I18nService } from '@core/i18n/i18n.service';
import { AppContext } from '@core/state/app-context.service';
import { Realtime } from '@core/state/realtime.service';
import { Alerts } from './alert-list';

describe('Alerts', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: SmartApi,
          useValue: {
            alerts: () => of({ items: [], page: 1, pageSize: 20, totalCount: 0, totalPages: 1 }),
          },
        },
        { provide: Realtime, useValue: { watchAlertChanges: () => EMPTY } },
        {
          provide: AppContext,
          useValue: {
            selectedSiteId: signal('site-1'),
            auth: { canWrite: () => true },
          },
        },
      ],
    });
    TestBed.inject(I18nService).setLang('en');
  });

  it('renders Alerts heading and empty state when no alerts match', () => {
    const fixture = TestBed.createComponent(Alerts);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Alerts');
    expect(el.querySelector('app-state')).toBeTruthy();
  });
});
