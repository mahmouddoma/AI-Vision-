import { LocalizedFormat } from '@core/i18n/localized-format.service';
import { I18nService } from '@core/i18n/i18n.service';
import { TranslatePipe } from '@core/i18n/translate.pipe';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  signal,
  inject,
} from '@angular/core';
import { ChartPoint } from '@core/models';
import { Quality } from '@shared/components/quality/quality';
import { MetricQualityView } from '@shared/components/metric-quality/metric-quality';
import { Table } from '@shared/components/table/table';
import { Pagination } from '@shared/components/pagination/pagination';
import { Icon } from '@shared/components/icon/icon';

export type { ChartPoint };

@Component({
  selector: 'app-chart',
  imports: [TranslatePipe, Table, Quality, Pagination, MetricQualityView, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './chart.html',
  styleUrl: './chart.css',
})
export class Chart {
  private static idCounter = 0;
  readonly chartId = 'ch-' + ++Chart.idCounter;

  readonly kind = input<'line' | 'area' | 'groupedBar' | 'divergingBar' | 'histogram'>('line');
  readonly palette = input<'teal' | 'indigo' | 'coral' | 'sky' | 'rose'>('teal');
  readonly effectiveKind = computed(() => {
    const k = this.kind();
    if (k === 'line' || k === 'area') {
      const validPrimary = this.points().filter((p) => this.isValidPoint(p, false) != null).length;
      const validSecondary = this.secondaryLabel()
        ? this.points().filter((p) => this.isValidPoint(p, true) != null).length
        : 0;
      if (validPrimary < 2 && validSecondary < 2) {
        return 'groupedBar' as const;
      }
    }
    return k;
  });
  readonly colors = computed(() => {
    switch (this.palette()) {
      case 'indigo':
        return {
          primary: '#7c3aed',
          primaryLight: '#a78bfa',
          secondary: '#ec4899',
          secondaryLight: '#f472b6',
        };
      case 'coral':
        return {
          primary: '#10b981',
          primaryLight: '#34d399',
          secondary: '#f59e0b',
          secondaryLight: '#fbbf24',
        };
      case 'sky':
        return {
          primary: '#0ea5e9',
          primaryLight: '#38bdf8',
          secondary: '#6366f1',
          secondaryLight: '#818cf8',
        };
      case 'rose':
        return {
          primary: '#ef4444',
          primaryLight: '#f87171',
          secondary: '#f59e0b',
          secondaryLight: '#fbbf24',
        };
      default:
        return {
          primary: '#087f7b',
          primaryLight: '#14b8a6',
          secondary: '#0ea5e9',
          secondaryLight: '#38bdf8',
        };
    }
  });
  readonly title = input.required<string>();
  readonly description = input('');
  readonly points = input<ChartPoint[]>([]);
  readonly tableOpen = signal(false);
  readonly tablePage = signal(1);
  readonly tablePages = computed(() => Math.ceil(this.points().length / 100));
  readonly visiblePoints = computed(() =>
    this.points().slice((this.tablePage() - 1) * 100, this.tablePage() * 100),
  );
  readonly primaryLabel = input('Average');
  readonly secondaryLabel = input('');
  readonly i18n = inject(I18nService);
  readonly num = inject(LocalizedFormat).number;
  readonly hasValues = computed(() =>
    this.points().some((p) => p.value != null || p.secondary != null),
  );
  readonly observedMax = computed<number | null>(() => {
    const vals = this.points()
      .flatMap((p) => [p.value, p.secondary])
      .filter((v): v is number => v != null && Number.isFinite(v));
    return vals.length ? Math.max(...vals) : null;
  });
  readonly max = computed(() =>
    Math.max(1, ...this.points().flatMap((p) => [p.value ?? 0, p.secondary ?? 0])),
  );
  readonly min = computed(() =>
    Math.min(0, ...this.points().flatMap((p) => [p.value ?? 0, p.secondary ?? 0])),
  );

  readonly midLabel = computed(() => {
    const pts = this.points();
    if (pts.length < 3) return '';
    return pts[Math.floor(pts.length / 2)]?.label || '';
  });

  readonly showAllAxisLabels = computed(
    () => this.isBarChart() && this.points().length > 0 && this.points().length <= 6,
  );

  readonly chartAriaLabel = computed(() => {
    const desc = this.description().trim();
    const suffix = this.i18n.t('. Exact values in the data table below.');
    return desc ? `${this.title()}. ${desc}${suffix}` : `${this.title()}${suffix}`;
  });

  readonly latestPoint = computed(() => {
    const pts = this.points();
    for (let i = pts.length - 1; i >= 0; i--) {
      if (pts[i].value != null || pts[i].secondary != null) return pts[i];
    }
    return null;
  });

  readonly hoveredIndex = signal<number | null>(null);
  readonly hoveredPoint = computed(() => {
    const idx = this.hoveredIndex();
    return idx != null ? (this.points()[idx] ?? null) : null;
  });
  readonly isBarChart = computed(() => {
    const k = this.effectiveKind();
    return k !== 'line' && k !== 'area';
  });
  readonly hoveredX = computed(() => {
    const idx = this.hoveredIndex();
    if (idx == null) return 0;
    const count = this.points().length;
    if (this.isBarChart() && count > 0) {
      return ((idx + 0.5) / count) * 640;
    }
    return this.x(idx);
  });
  readonly hoveredPercent = computed(() =>
    Math.max(0, Math.min(100, (this.hoveredX() / 640) * 100)),
  );
  readonly hoveredYPrimary = computed(() => {
    const p = this.hoveredPoint();
    return p?.value != null ? this.y(p.value) : null;
  });
  readonly hoveredYSecondary = computed(() => {
    const p = this.hoveredPoint();
    return p?.secondary != null ? this.y(p.secondary) : null;
  });

  onHover(event: MouseEvent): void {
    this.updateHoverFromClientX(event.clientX, event.currentTarget as SVGSVGElement);
  }

  onTouch(event: TouchEvent): void {
    if (!event.touches.length) return;
    this.updateHoverFromClientX(event.touches[0].clientX, event.currentTarget as SVGSVGElement);
  }

  private updateHoverFromClientX(clientX: number, svg: SVGSVGElement): void {
    const rect = svg.getBoundingClientRect();
    const count = this.points().length;
    if (!rect.width || count === 0) return;
    const xRatio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const idx = this.isBarChart()
      ? Math.min(count - 1, Math.floor(xRatio * count))
      : Math.min(count - 1, Math.max(0, Math.round(xRatio * (count - 1))));
    this.hoveredIndex.set(idx);
  }

  onLeave(): void {
    this.hoveredIndex.set(null);
  }

  private x(index: number): number {
    const count = this.points().length;
    if (count <= 1) return 320;
    return (index / (count - 1)) * 640;
  }

  private y(value: number): number {
    return 170 - ((value - this.min()) / (this.max() - this.min())) * 160;
  }

  private isValidPoint(point: ChartPoint, secondary: boolean): number | null {
    const value = secondary ? point.secondary : point.value;
    if (
      value == null ||
      point.quality?.kind === 'InsufficientData' ||
      point.metricQuality?.provenance === 'InsufficientData'
    ) {
      return null;
    }
    return value;
  }

  isolatedDots(secondary: boolean): { x: number; y: number }[] {
    const pts = this.points();
    const dots: { x: number; y: number }[] = [];
    for (let i = 0; i < pts.length; i++) {
      const value = this.isValidPoint(pts[i], secondary);
      if (value == null) continue;
      const prevValid = i > 0 && this.isValidPoint(pts[i - 1], secondary) != null;
      const nextValid = i < pts.length - 1 && this.isValidPoint(pts[i + 1], secondary) != null;
      if (!prevValid && !nextValid) {
        dots.push({ x: this.x(i), y: this.y(value) });
      }
    }
    return dots;
  }

  bars(secondary = false): string {
    const count = Math.max(1, this.points().length);
    const slotWidth = 640 / count;
    const paired = Boolean(this.secondaryLabel());
    const gap = paired ? Math.min(8, slotWidth * 0.08) : 0;
    const rawBarWidth = (slotWidth * 0.66 - gap) / (paired ? 2 : 1);
    const barWidth = Math.max(4, Math.min(54, rawBarWidth));
    const groupWidth = paired ? barWidth * 2 + gap : barWidth;
    const baseY = this.y(0);

    return this.points()
      .map((p, i) => {
        const value = secondary ? p.secondary : p.value;
        const quality = secondary ? p.secondaryMetricQuality : p.metricQuality;
        if (value == null || quality?.provenance === 'InsufficientData') return '';
        const topY = this.y(value);
        const x = i * slotWidth + (slotWidth - groupWidth) / 2 + (secondary ? barWidth + gap : 0);
        const height = Math.abs(baseY - topY);
        if (height < 0.5) return '';
        const r = Math.min(5, barWidth / 2, height / 2);
        if (topY <= baseY) {
          return `M${x.toFixed(2)},${baseY.toFixed(2)}V${(topY + r).toFixed(2)}Q${x.toFixed(2)},${topY.toFixed(2)} ${(x + r).toFixed(2)},${topY.toFixed(2)}H${(x + barWidth - r).toFixed(2)}Q${(x + barWidth).toFixed(2)},${topY.toFixed(2)} ${(x + barWidth).toFixed(2)},${(topY + r).toFixed(2)}V${baseY.toFixed(2)}Z`;
        }
        return `M${x.toFixed(2)},${baseY.toFixed(2)}V${(topY - r).toFixed(2)}Q${x.toFixed(2)},${topY.toFixed(2)} ${(x + r).toFixed(2)},${topY.toFixed(2)}H${(x + barWidth - r).toFixed(2)}Q${(x + barWidth).toFixed(2)},${topY.toFixed(2)} ${(x + barWidth).toFixed(2)},${(topY - r).toFixed(2)}V${baseY.toFixed(2)}Z`;
      })
      .filter(Boolean)
      .join(' ');
  }

  private segments(secondary: boolean): { x: number; y: number }[][] {
    const segs: { x: number; y: number }[][] = [];
    let current: { x: number; y: number }[] = [];
    const pts = this.points();
    for (let i = 0; i < pts.length; i++) {
      const value = this.isValidPoint(pts[i], secondary);
      if (value == null) {
        if (current.length) {
          segs.push(current);
          current = [];
        }
        continue;
      }
      current.push({ x: this.x(i), y: this.y(value) });
    }
    if (current.length) segs.push(current);
    return segs;
  }

  private smoothSegmentPath(pts: { x: number; y: number }[]): string {
    if (!pts.length) return '';
    let d = `M${pts[0].x.toFixed(2)},${pts[0].y.toFixed(2)}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const cx = ((prev.x + curr.x) / 2).toFixed(2);
      d += ` C${cx},${prev.y.toFixed(2)} ${cx},${curr.y.toFixed(2)} ${curr.x.toFixed(2)},${curr.y.toFixed(2)}`;
    }
    return d;
  }

  area(): string {
    const base = this.y(0).toFixed(2);
    return this.segments(false)
      .map((seg) => {
        const line = this.smoothSegmentPath(seg);
        const firstX = seg[0].x.toFixed(2);
        const lastX = seg[seg.length - 1].x.toFixed(2);
        return `${line} L${lastX},${base} L${firstX},${base} Z`;
      })
      .join(' ');
  }

  constructor() {
    effect(() => {
      this.points();
      this.tablePage.set(1);
    });
  }

  path(secondary: boolean): string {
    return this.segments(secondary)
      .map((seg) => this.smoothSegmentPath(seg))
      .join(' ');
  }
}
