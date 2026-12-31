import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { Drawer } from '@shared/components/drawer/drawer';
import { MetricQualityView } from '@shared/components/metric-quality/metric-quality';
import { Pagination } from '@shared/components/pagination/pagination';
import { Table } from '@shared/components/table/table';
import {
  CongestionVm,
  DrawerZone,
  InsightsVm,
  QualityVm,
  formatSmartSeconds,
} from '../../smart-analytics.vm';

@Component({
  selector: 'app-smart-detail-drawer',
  imports: [RouterLink, TranslatePipe, Drawer, Table, Pagination, MetricQualityView],
  templateUrl: './smart-detail-drawer.html',
  styleUrl: './smart-detail-drawer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SmartDetailDrawer {
  readonly drawerOpen = input<boolean>(false);
  readonly drawerType = input<'zone' | 'camera' | 'episode' | 'insight' | null>(null);
  readonly selectedZoneForDrawer = input<DrawerZone | null>(null);
  readonly congestionVm = input<CongestionVm | null>(null);
  readonly qualityVm = input<QualityVm | null>(null);
  readonly insightsVm = input<InsightsVm | null>(null);

  readonly closed = output<void>();
  readonly bucketPageChange = output<number>();

  private readonly i18n = inject(I18nService);
  readonly format = inject(LocalizedFormat);
  readonly num = this.format.number;

  formatSeconds(sec: number | null | undefined): string {
    return formatSmartSeconds(sec, this.num);
  }

  metricLabel(metricKey: string): string {
    const key = `${metricKey}.label`;
    const translated = this.i18n.t(key);
    return translated !== key ? translated : metricKey;
  }
}
