import { ChangeDetectionStrategy, Component, inject, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { Chart } from '@shared/components/chart/chart';
import { Icon } from '@shared/components/icon/icon';
import { MetricQualityView } from '@shared/components/metric-quality/metric-quality';
import { StateView } from '@shared/components/state-view/state-view';
import { Table } from '@shared/components/table/table';
import { VisualizationView } from '@shared/components/visualization/visualization';
import { FlowVm, SmartChartState } from '../../smart-analytics.vm';

@Component({
  selector: 'app-smart-flow-section',
  imports: [
    FormsModule,
    RouterLink,
    TranslatePipe,
    Icon,
    Chart,
    StateView,
    Table,
    MetricQualityView,
    VisualizationView,
  ],
  templateUrl: './flow-section.html',
  styleUrl: './flow-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FlowSection {
  readonly vm = input.required<FlowVm>();
  readonly chart = input.required<SmartChartState>();
  readonly metric = model<string>('arrivalsPerMinute');
  readonly chartType = model<string>('');
  readonly zoneSearch = model<string>('');

  readonly selectZone = output<string | null>();
  readonly inspectZone = output<string>();
  readonly reloadChart = output<void>();

  readonly num = inject(LocalizedFormat).number;
}
