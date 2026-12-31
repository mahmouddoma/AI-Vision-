import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { Icon, IconName } from '@shared/components/icon/icon';

@Component({
  selector: 'app-metric',
  imports: [Icon, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './metric.html',
  styleUrl: './metric.css',
})
export class Metric {
  private readonly i18n = inject(I18nService);
  readonly label = input.required<string>();
  readonly value = input<string | number>('N/A');
  readonly detail = input('');
  readonly icon = input<IconName>();
  readonly tone = input<string>('accent');

  localizedValue(): string | number {
    const value = this.value();
    return typeof value === 'string' ? this.i18n.t(value) : value;
  }
}
