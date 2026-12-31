import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { UiError } from '@core/models';
import { Icon, IconName } from '@shared/components/icon/icon';

@Component({
  selector: 'app-state',
  imports: [Icon, TranslatePipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './state-view.html',
  styleUrl: './state-view.css',
})
export class StateView {
  readonly i18n = inject(I18nService);
  readonly loading = input(false);
  readonly error = input<UiError | null>(null);
  readonly title = input('Nothing here yet');
  readonly message = input('Data will appear here when it is available.');
  readonly icon = input<IconName>('database');
  readonly retry = output<void>();
}
