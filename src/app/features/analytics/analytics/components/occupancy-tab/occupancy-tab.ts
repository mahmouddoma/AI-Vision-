import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import {
  OccupancyReport,
  PeakHoursReport,
  ReportPeriod,
  ReportSlice,
  UtilizationReport,
  ZonePeriod,
} from '@core/models';
import { Chart } from '@shared/components/chart/chart';
import { Icon } from '@shared/components/icon/icon';
import { Quality } from '@shared/components/quality/quality';
import { StateView } from '@shared/components/state-view/state-view';
import { Table } from '@shared/components/table/table';

@Component({
  selector: 'app-analytics-occupancy-tab',
  imports: [TranslatePipe, Chart, Icon, Quality, StateView, Table],
  templateUrl: './occupancy-tab.html',
  styleUrl: './occupancy-tab.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OccupancyTab {
  readonly occupancySlice = input.required<ReportSlice<OccupancyReport>>();
  readonly peaksSlice = input.required<ReportSlice<PeakHoursReport>>();
  readonly utilizationSlice = input.required<ReportSlice<UtilizationReport>>();
  readonly period = input<ReportPeriod | undefined>(undefined);

  readonly selectZone = output<string>();
  readonly retry = output<'occupancy' | 'peaks' | 'utilization'>();

  private readonly format = inject(LocalizedFormat);
  readonly num = this.format.number;
  readonly date = this.format.timestamp;
  readonly sourceTime = this.format.sourceTime;
  readonly points = this.format.zonePoints;

  peakTime(utc: string | null, ms: number | null): string {
    const period = this.period();
    return period?.timeBasis === 'sourceTime'
      ? this.sourceTime(ms)
      : utc
        ? this.date(utc, period?.timeZoneId)
        : 'N/A';
  }

  bucket(point: ZonePeriod | null): string {
    return !point
      ? 'N/A'
      : this.period()?.timeBasis === 'sourceTime'
        ? this.sourceTime(point.period.startSourceTimeMs)
        : this.date(point.period.startUtc, this.period()?.timeZoneId);
  }

  utilization(id: string) {
    return this.utilizationSlice().data?.zones.find((zone) => zone.zoneId === id);
  }
}
