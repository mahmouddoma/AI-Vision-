import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { Icon } from '@shared/components/icon/icon';
import { SystemStatus } from '../system-status/system-status';

@Component({
  selector: 'app-system-health',
  imports: [Icon, SystemStatus, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './system-health.html',
  styleUrl: './system-health.css',
})
export class SystemHealth {}
