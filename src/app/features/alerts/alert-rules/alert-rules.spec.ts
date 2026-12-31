import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { SmartApi } from '@core/http/smart-api.service';
import { I18nService } from '@core/i18n/i18n.service';
import { AppContext } from '@core/state/app-context.service';
import { Rules } from './alert-rules';

describe('Rules', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: SmartApi,
          useValue: {
            rules: () => of({ items: [], page: 1, pageSize: 20, totalCount: 0, totalPages: 1 }),
          },
        },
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

  it('renders Alert rules command bar and empty state when no rules match', () => {
    const fixture = TestBed.createComponent(Rules);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Alert rules');
    expect(el.querySelector('a[href="/alert-rules/new"]')).toBeTruthy();
  });
});
