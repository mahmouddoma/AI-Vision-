import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { DataQuality } from '@core/models';
import { Status } from '@shared/components/status/status';

@Component({
  selector: 'app-quality',
  imports: [TranslatePipe, Status],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './quality.html',
  styleUrl: './quality.css',
})
export class Quality {
  readonly value = input<DataQuality | null | undefined>();
  readonly num = inject(LocalizedFormat).number;
}
