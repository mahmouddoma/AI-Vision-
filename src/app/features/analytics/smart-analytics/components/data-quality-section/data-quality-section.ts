import { ChangeDetectionStrategy, Component, inject, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { Icon } from '@shared/components/icon/icon';
import { StateView } from '@shared/components/state-view/state-view';
import { Table } from '@shared/components/table/table';
import { VisualizationView } from '@shared/components/visualization/visualization';
import { QualityVm, SmartChartState } from '../../smart-analytics.vm';

@Component({
  selector: 'app-smart-quality-section',
  imports: [FormsModule, TranslatePipe, Icon, StateView, Table, VisualizationView],
  templateUrl: './data-quality-section.html',
  styleUrl: './data-quality-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataQualitySection {
  readonly vm = input.required<QualityVm>();
  readonly chart = input.required<SmartChartState>();
  readonly metric = model<string>('fps');
  readonly chartType = model<string>('');
  readonly cameraSearch = model<string>('');

  readonly inspectCamera = output<string>();
  readonly reloadChart = output<void>();

  readonly num = inject(LocalizedFormat).number;
}
