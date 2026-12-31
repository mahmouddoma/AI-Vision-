import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { AppContext } from '@core/state/app-context.service';
import { SystemHealthStore } from '@core/state/system-health.store';
import { Icon } from '@shared/components/icon/icon';
import { StateView } from '@shared/components/state-view/state-view';
import { Status } from '@shared/components/status/status';
import { TranslatePipe } from '@core/i18n/translate.pipe';

@Component({
  selector: 'app-system-status',
  imports: [Icon, StateView, Status, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './system-status.css',
  templateUrl: './system-status.html',
})
export class SystemStatus {
  readonly isPage = input(false);
  readonly context = inject(AppContext);
  readonly health = inject(SystemHealthStore);
  readonly loading = this.health.loading;
  readonly num = inject(LocalizedFormat).number;
  readonly date = inject(LocalizedFormat).timestamp;
  readonly activePercent = computed(() => {
    const s = this.health.monitoring();
    if (!s || !s.registeredCameras) return 0;
    return Math.min(100, (s.activeCameras / s.registeredCameras) * 100);
  });
  readonly telemetryMix = computed(() => {
    const s = this.health.monitoring();
    const raw = [
      { key: 'fresh', label: 'Fresh', value: s?.fresh ?? 0, color: '#10b981' },
      { key: 'stale', label: 'Stale', value: s?.stale ?? 0, color: '#f59e0b' },
      { key: 'noRecent', label: 'No recent data', value: s?.noRecentData ?? 0, color: '#ef4444' },
      { key: 'never', label: 'Never received', value: s?.neverReceived ?? 0, color: '#94a3b8' },
      { key: 'ended', label: 'Ended', value: s?.ended ?? 0, color: '#6366f1' },
    ];
    const total = raw.reduce((sum, item) => sum + item.value, 0);
    const circumference = 2 * Math.PI * 38;
    let offset = 0;
    const slices = raw.map((item) => {
      const share = total > 0 ? item.value / total : 0;
      const len = share * circumference;
      const slice = {
        ...item,
        percent: share * 100,
        dasharray: `${len.toFixed(2)} ${(circumference - len).toFixed(2)}`,
        dashoffset: -offset,
      };
      offset += len;
      return slice;
    });
    return { total, slices };
  });

  refresh(): void {
    this.context.refresh();
  }
}

