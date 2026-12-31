import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { WrongWayReport } from '@core/models';
import { Chart } from '@shared/components/chart/chart';
import { Icon } from '@shared/components/icon/icon';
import { Quality } from '@shared/components/quality/quality';

@Component({
  selector: 'app-analytics-wrong-way-tab',
  imports: [TranslatePipe, Chart, Icon, Quality],
  templateUrl: './wrong-way-tab.html',
  styleUrl: './wrong-way-tab.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WrongWayTab {
  readonly report = input.required<WrongWayReport>();

  private readonly format = inject(LocalizedFormat);
  readonly num = this.format.number;
  readonly points = this.format.zonePoints;

  readonly hasWrongWayData = computed(() =>
    this.report().zones.some((zone) => zone.dataQuality.kind !== 'InsufficientData'),
  );
}
