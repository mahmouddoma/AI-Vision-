import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, finalize, map, of, startWith, switchMap } from 'rxjs';
import { apiError } from '@core/http/api-error';
import { UiError } from '@core/models';
import { SmartApi } from '@core/http/smart-api.service';
import { AlertRule } from '@core/models';
import { AppContext } from '@core/state/app-context.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { StateView } from '@shared/components/state-view/state-view';
import { Table } from '@shared/components/table/table';
import { Pagination } from '@shared/components/pagination/pagination';
import { Icon } from '@shared/components/icon/icon';
import { Status } from '@shared/components/status/status';

@Component({
  selector: 'app-alert-rules',
  imports: [
    FormsModule,
    RouterLink,
    RouterLinkActive,
    TranslatePipe,
    StateView,
    Table,
    Pagination,
    Icon,
    Status,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './alert-rules.html',
  styleUrl: './alert-rules.css',
})
export class Rules {
  private readonly api = inject(SmartApi);
  private readonly destroy = inject(DestroyRef);
  readonly context = inject(AppContext);
  readonly page = signal(1);
  readonly search = signal('');
  readonly version = signal(0);
  readonly saving = signal(false);
  readonly error = signal<UiError | null>(null);
  readonly result = toSignal(
    toObservable(
      computed(() => ({
        site: this.context.selectedSiteId(),
        page: this.page(),
        search: this.search(),
        version: this.version(),
      })),
    ).pipe(
      switchMap(({ site, page, search }) =>
        site
          ? this.api.rules(site, { page, pageSize: 20, search }).pipe(
              map((data) => ({ data, loading: false, error: null })),
              catchError((error) => of({ data: null, loading: false, error: apiError(error) })),
              startWith({ data: null, loading: true, error: null }),
            )
          : of({ data: null, loading: false, error: null }),
      ),
    ),
    { initialValue: { data: null, loading: true, error: null } },
  );
  reload(): void {
    this.version.update((v) => v + 1);
  }
  status(rule: AlertRule): void {
    if (this.saving() || !this.context.auth.canWrite(rule.scope.siteId)) return;
    this.saving.set(true);
    this.error.set(null);
    this.api
      .ruleStatus(rule)
      .pipe(
        finalize(() => this.saving.set(false)),
        takeUntilDestroyed(this.destroy),
      )
      .subscribe({
        next: () => this.reload(),
        error: (error) => {
          this.error.set(apiError(error));
          this.reload();
        },
      });
  }
}
