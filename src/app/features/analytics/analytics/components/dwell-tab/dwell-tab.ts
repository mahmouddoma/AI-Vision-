import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { ChartPoint, DwellReport, ReportSlice } from '@core/models';
import { Chart } from '@shared/components/chart/chart';
import { Quality } from '@shared/components/quality/quality';
import { StateView } from '@shared/components/state-view/state-view';
import { Status } from '@shared/components/status/status';
import { Table } from '@shared/components/table/table';

@Component({
  selector: 'app-analytics-dwell-tab',
  imports: [TranslatePipe, Chart, Quality, StateView, Status, Table],
  templateUrl: './dwell-tab.html',
  styleUrl: './dwell-tab.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DwellTab {
  readonly dwellSlice = input.required<ReportSlice<DwellReport>>();

  readonly selectZone = output<string>();
  readonly retry = output<void>();

  private readonly format = inject(LocalizedFormat);
  readonly num = this.format.number;
  readonly duration = this.format.duration;

  readonly dwellPoints = computed<ChartPoint[]>(() =>
    (this.dwellSlice().data?.zones ?? []).map((zone) => ({
      label: zone.zoneName,
      value:
        zone.dataQuality.kind === 'InsufficientData' ? null : zone.reportedAverageDwellSeconds,
      secondary:
        zone.dataQuality.kind === 'InsufficientData'
          ? null
          : zone.estimatedHistoricalAverageDwellSeconds,
      quality: zone.dataQuality,
    })),
  );
}
