import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { ReportSlice, TrafficReport } from '@core/models';
import { Chart } from '@shared/components/chart/chart';
import { Icon } from '@shared/components/icon/icon';
import { Quality } from '@shared/components/quality/quality';
import { StateView } from '@shared/components/state-view/state-view';
import { Table } from '@shared/components/table/table';

@Component({
  selector: 'app-analytics-traffic-tab',
  imports: [TranslatePipe, Chart, Icon, Quality, StateView, Table],
  templateUrl: './traffic-tab.html',
  styleUrl: './traffic-tab.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrafficTab {
  readonly trafficSlice = input.required<ReportSlice<TrafficReport>>();
  readonly trendsSlice = input.required<ReportSlice<TrafficReport>>();

  readonly retry = output<'traffic' | 'trends'>();

  private readonly format = inject(LocalizedFormat);
  readonly num = this.format.number;
  readonly points = this.format.zonePoints;

  readonly hasTrafficData = computed(
    () =>
      this.trafficSlice().data?.zones.some(
        (zone) => zone.dataQuality.kind !== 'InsufficientData',
      ) ?? false,
  );
}
