import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { StaffReport } from '@core/models';
import { Chart } from '@shared/components/chart/chart';
import { Quality } from '@shared/components/quality/quality';

@Component({
  selector: 'app-analytics-staff-tab',
  imports: [TranslatePipe, Chart, Quality],
  templateUrl: './staff-tab.html',
  styleUrl: './staff-tab.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StaffTab {
  readonly report = input.required<StaffReport>();
  readonly staffPoints = inject(LocalizedFormat).staffPoints;
}
