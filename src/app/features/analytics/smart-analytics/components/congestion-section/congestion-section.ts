import { ChangeDetectionStrategy, Component, inject, input, model, output } from '@angular/core';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { Icon } from '@shared/components/icon/icon';
import { MetricQualityView } from '@shared/components/metric-quality/metric-quality';
import { Pagination } from '@shared/components/pagination/pagination';
import { StateView } from '@shared/components/state-view/state-view';
import { Table } from '@shared/components/table/table';
import { VisualizationView } from '@shared/components/visualization/visualization';
import { CongestionVm, SmartChartState, formatSmartSeconds } from '../../smart-analytics.vm';

@Component({
  selector: 'app-smart-congestion-section',
  imports: [TranslatePipe, Icon, StateView, Table, Pagination, MetricQualityView, VisualizationView],
  templateUrl: './congestion-section.html',
  styleUrl: './congestion-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CongestionSection {
  readonly vm = input.required<CongestionVm>();
  readonly chart = input.required<SmartChartState>();
  readonly metric = model<string>('averageOccupancy');
  readonly chartType = model<string>('');

  readonly selectZone = output<string | null>();
  readonly inspectEpisode = output<string>();
  readonly pageChange = output<number>();
  readonly reloadChart = output<void>();

  readonly num = inject(LocalizedFormat).number;

  formatSeconds(sec: number | null | undefined): string {
    return formatSmartSeconds(sec, this.num);
  }
}
