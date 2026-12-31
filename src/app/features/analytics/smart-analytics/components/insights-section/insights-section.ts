import { ChangeDetectionStrategy, Component, inject, input, model, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { ReportFilter } from '@core/models';
import { Icon } from '@shared/components/icon/icon';
import { MetricQualityView } from '@shared/components/metric-quality/metric-quality';
import { StateView } from '@shared/components/state-view/state-view';
import { InsightsVm } from '../../smart-analytics.vm';

@Component({
  selector: 'app-smart-insights-section',
  imports: [RouterLink, TranslatePipe, Icon, StateView, MetricQualityView],
  templateUrl: './insights-section.html',
  styleUrl: './insights-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InsightsSection {
  readonly vm = input.required<InsightsVm>();
  readonly filter = input<ReportFilter | null>(null);
  readonly insightsFilter = model<'all' | 'critical' | 'warning' | 'info'>('all');

  readonly inspectInsight = output<string>();

  readonly num = inject(LocalizedFormat).number;
}
