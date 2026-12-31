import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Visualization, Vertex, VisualizationPoint } from '@core/models';
import { PeriodPoint, ReportPeriod } from '@core/models';
import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import { Chart, ChartPoint } from '@shared/components/chart/chart';
import { MetricQualityView } from '@shared/components/metric-quality/metric-quality';
import { Table } from '@shared/components/table/table';
import { Icon } from '@shared/components/icon/icon';

@Component({
  selector: 'app-visualization',
  imports: [Chart, MetricQualityView, Table, RouterLink, TranslatePipe, Icon],
  styleUrl: './visualization.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './visualization.html',
})
export class VisualizationView {
  readonly value = input.required<Visualization>();
  readonly activeSeriesIndex = signal(0);
  readonly format = inject(LocalizedFormat);
  readonly num = this.format.number;
  readonly grouped = computed(() => {
    const v = this.value();
    if (v.visualizationType !== 'groupedBar') return [];
    const pending = [...v.series];
    const groups: {
      id: string;
      title: string;
      primary: string;
      secondary: string;
      points: ChartPoint[];
    }[] = [];
    const key = (p: VisualizationPoint) =>
      `${p.period.startUtc ?? ''}:${p.period.startSourceTimeMs ?? ''}`;
    while (pending.length) {
      const first = pending.shift()!;
      const index = pending.findIndex(
        (s) =>
          s.scope.siteId === first.scope.siteId &&
          s.scope.cameraId === first.scope.cameraId &&
          s.scope.zoneId === first.scope.zoneId,
      );
      const second = index >= 0 ? pending.splice(index, 1)[0] : undefined;
      const next = new Map(second?.points.map((p) => [key(p), p]));
      const primary = new Map(first.points.map((p) => [key(p), p]));
      const periods = [
        ...first.points,
        ...(second?.points.filter((p) => !primary.has(key(p))) ?? []),
      ];
      groups.push({
        id: first.seriesId,
        title: first.label,
        primary: first.label,
        secondary: second?.label ?? '',
        points: periods.map((p) => ({
          label: this.label(p.period, v.period),
          value: primary.get(key(p))?.value ?? null,
          secondary: next.get(key(p))?.value ?? null,
          metricQuality: primary.get(key(p))?.quality,
          secondaryMetricQuality: next.get(key(p))?.quality,
        })),
      });
    }
    return groups;
  });
  label(point: PeriodPoint, period: ReportPeriod): string {
    return period.timeBasis === 'sourceTime'
      ? this.format.sourceTime(point.startSourceTimeMs)
      : this.format.timestamp(point.startUtc, period.timeZoneId);
  }
  points(points: VisualizationPoint[], period: ReportPeriod): ChartPoint[] {
    return points.map((p) => ({
      label: this.label(p.period, period),
      value: p.value,
      metricQuality: p.quality,
    }));
  }
  bins(
    bins: { label: string; value: number | null; quality: VisualizationPoint['quality'] }[],
  ): ChartPoint[] {
    return bins.map((b) => ({ label: b.label, value: b.value, metricQuality: b.quality }));
  }
  polygon(vertices: Vertex[]): string {
    return vertices.map((v) => `${v.x * 1000},${v.y * 700}`).join(' ');
  }
  intensity(value: number, zones: { value: number | null }[]): number {
    return 0.15 + (0.85 * Math.max(0, value)) / Math.max(1, ...zones.map((z) => z.value ?? 0));
  }
  gaugeDashoffset(value: number | null, min: number, max: number): number {
    if (value == null || max <= min) return 138.23;
    const clamped = Math.max(min, Math.min(max, value));
    const fraction = (clamped - min) / (max - min);
    return +(138.23 * (1 - fraction)).toFixed(2);
  }
  gaugeColor(value: number | null, thresholds?: { label: string; value: number }[]): string {
    if (value == null) return '#94a3b8';
    if (thresholds && thresholds.length) {
      const crit = thresholds.find((t) => t.label.toLowerCase() === 'critical');
      if (crit && value >= crit.value) return '#ef4444';
      const warn = thresholds.find((t) => t.label.toLowerCase() === 'warning');
      if (warn && value >= warn.value) return '#f59e0b';
    }
    return '#087f7b';
  }
}
