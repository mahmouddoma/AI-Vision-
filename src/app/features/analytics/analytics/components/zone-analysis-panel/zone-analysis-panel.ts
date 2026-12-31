import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { ReportPeriod, ReportResult, ReportSlice, ZoneResult } from '@core/models';
import { Chart } from '@shared/components/chart/chart';
import { Icon } from '@shared/components/icon/icon';
import { Quality } from '@shared/components/quality/quality';
import { StateView } from '@shared/components/state-view/state-view';

@Component({
  selector: 'app-analytics-zone-analysis-panel',
  imports: [TranslatePipe, Chart, Icon, Quality, StateView],
  templateUrl: './zone-analysis-panel.html',
  styleUrl: './zone-analysis-panel.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ZoneAnalysisPanel {
  readonly zoneSummarySlice = input.required<ReportSlice<ZoneResult>>();
  readonly zoneSeriesSlice = input.required<ReportSlice<ReportResult>>();
  readonly period = input<ReportPeriod | undefined>(undefined);
  readonly zoneLoading = input(false);
  readonly zoneAllFailed = input(false);

  readonly closed = output<void>();
  readonly retry = output<'summary' | 'series'>();

  private readonly format = inject(LocalizedFormat);
  readonly num = this.format.number;
  readonly duration = this.format.duration;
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
}
