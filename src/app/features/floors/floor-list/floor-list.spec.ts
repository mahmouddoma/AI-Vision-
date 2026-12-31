import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { SmartApi } from '@core/http/smart-api.service';
import { I18nService } from '@core/i18n/i18n.service';
import { AppContext } from '@core/state/app-context.service';
import { Floors } from './floor-list';

describe('Floors', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: SmartApi,
          useValue: {
            floors: () => of({ items: [], page: 1, pageSize: 20, totalCount: 0, totalPages: 1 }),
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

  it('renders Floors heading and empty state when site has no floors', () => {
    const fixture = TestBed.createComponent(Floors);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Floors');
    expect(el.querySelector('app-state')).toBeTruthy();
  });
});
