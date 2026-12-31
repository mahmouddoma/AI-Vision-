import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { ChartPoint, RankingReport, ReportSlice } from '@core/models';
import { Chart } from '@shared/components/chart/chart';
import { Icon } from '@shared/components/icon/icon';
import { Quality } from '@shared/components/quality/quality';
import { StateView } from '@shared/components/state-view/state-view';
import { Table } from '@shared/components/table/table';

@Component({
  selector: 'app-analytics-rankings-tab',
  imports: [TranslatePipe, Chart, Icon, Quality, StateView, Table],
  templateUrl: './rankings-tab.html',
  styleUrl: './rankings-tab.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RankingsTab {
  readonly mode = input<'rankings' | 'dwell'>('rankings');
  readonly rankingsSlice = input.required<ReportSlice<RankingReport>>();

  readonly selectZone = output<string>();
  readonly retry = output<void>();

  readonly num = inject(LocalizedFormat).number;

  readonly rankingPoints = computed<ChartPoint[]>(() =>
    (this.rankingsSlice().data?.items ?? []).map((item) => ({
      label: item.zoneName,
      value: item.dataQuality.kind === 'InsufficientData' ? null : item.value,
      quality: item.dataQuality,
    })),
  );
}
