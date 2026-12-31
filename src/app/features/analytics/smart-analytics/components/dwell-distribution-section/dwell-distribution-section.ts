import { ChangeDetectionStrategy, Component, inject, input, model, output } from '@angular/core';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { ReportFilter } from '@core/models';
import { Chart } from '@shared/components/chart/chart';
import { Icon } from '@shared/components/icon/icon';
import { MetricQualityView } from '@shared/components/metric-quality/metric-quality';
import { StateView } from '@shared/components/state-view/state-view';
import { Table } from '@shared/components/table/table';
import { VisualizationView } from '@shared/components/visualization/visualization';
import { DwellVm, SmartChartState, formatSmartSeconds } from '../../smart-analytics.vm';

@Component({
  selector: 'app-smart-dwell-section',
  imports: [
    TranslatePipe,
    Icon,
    Chart,
    StateView,
    Table,
    MetricQualityView,
    VisualizationView,
  ],
  templateUrl: './dwell-distribution-section.html',
  styleUrl: './dwell-distribution-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DwellDistributionSection {
  readonly vm = input.required<DwellVm>();
  readonly chart = input.required<SmartChartState>();
  readonly filter = input<ReportFilter | null>(null);
  readonly metric = model<string>('completedDwell');
  readonly longStay = model<boolean>(false);
  readonly dwellBinMode = model<'completed' | 'active'>('completed');

  readonly selectZone = output<string | null>();
  readonly inspectZone = output<string>();
  readonly reloadChart = output<void>();

  readonly num = inject(LocalizedFormat).number;

  formatSeconds(sec: number | null | undefined): string {
    return formatSmartSeconds(sec, this.num);
  }
}
