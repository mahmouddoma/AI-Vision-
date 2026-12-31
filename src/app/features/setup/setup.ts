import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { Api } from '@core/http/api.service';
import { apiError } from '@core/http/api-error';
import { AppContext } from '@core/state/app-context.service';
import { Camera } from '@core/models';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { StateView } from '@shared/components/state-view/state-view';
import { Icon } from '@shared/components/icon/icon';

@Component({
  selector: 'app-setup',
  imports: [RouterLink, TranslatePipe, StateView, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './setup.html',
  styleUrl: './setup.css',
})
export class Setup {
  readonly context = inject(AppContext);
  private readonly api = inject(Api);
  readonly version = signal(0);
  reload(): void {
    this.context.refresh();
    this.version.update((v) => v + 1);
  }
  readonly result = toSignal(
    toObservable(
      computed(() => {
        this.version();
        return this.context.selectedSiteId();
      }),
    ).pipe(
      switchMap((siteId) =>
        siteId
          ? this.api.all<Camera>('cameras', { siteId }).pipe(
              map((items) => ({ items, loading: false, error: null })),
              catchError((error) => of({ items: [], loading: false, error: apiError(error) })),
              startWith({ items: [], loading: true, error: null }),
            )
          : of({ items: [], loading: false, error: null }),
      ),
    ),
    { initialValue: { items: [], loading: true, error: null } },
  );
}
