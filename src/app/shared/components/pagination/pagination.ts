import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { Icon } from '@shared/components/icon/icon';

@Component({
  selector: 'app-pagination',
  imports: [Icon, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pagination.html',
  styleUrl: './pagination.css',
})
export class Pagination {
  readonly total = input(0);
  readonly page = input(1);
  readonly pages = input(1);
  readonly busy = input(false);
  readonly changed = output<number>();
}
