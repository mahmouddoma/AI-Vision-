import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { MetricQuality } from '@core/models';

@Component({
  selector: 'app-metric-quality',
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './metric-quality.html',
  styleUrl: './metric-quality.css',
})
export class MetricQualityView {
  readonly value = input<MetricQuality | null>(null);
  readonly num = inject(LocalizedFormat).number;
}
