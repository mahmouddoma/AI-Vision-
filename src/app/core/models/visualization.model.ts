import { MetricScope } from './common.model';
import { PeriodPoint, ReportPeriod } from './analytics.model';
import { Floor, ZoneLayout } from './floor.model';
import { DataQuality, MetricQuality } from './quality.model';

export interface ChartPoint {
  label: string;
  value: number | null;
  secondary?: number | null;
  quality?: DataQuality;
  metricQuality?: MetricQuality;
  secondaryMetricQuality?: MetricQuality;
}

export interface VisualizationPoint {
  period: PeriodPoint;
  value: number | null;
  quality: MetricQuality;
}

export interface VisualizationSeries {
  seriesId: string;
  label: string;
  scope: MetricScope;
  points: VisualizationPoint[];
}

export interface VisualizationBase {
  schemaVersion: number;
  metricKey: string;
  title: string;
  unit: string;
  period: ReportPeriod;
  sourceType: string;
  timeBasis: string;
  interval: string;
  refreshSeconds: number;
  quality: MetricQuality;
}

export interface SeriesVisualization extends VisualizationBase {
  visualizationType: 'line' | 'area' | 'groupedBar' | 'divergingBar';
  series: VisualizationSeries[];
}

export interface HistogramVisualization extends VisualizationBase {
  visualizationType: 'histogram';
  series: {
    seriesId: string;
    label: string;
    scope: MetricScope;
    bins: {
      label: string;
      lowerSeconds: number | null;
      upperSeconds: number | null;
      value: number | null;
      quality: MetricQuality;
    }[];
  }[];
}

export interface GaugeVisualization extends VisualizationBase {
  visualizationType: 'gauge';
  values: {
    scope: MetricScope;
    label: string;
    value: number | null;
    minimum: number;
    maximum: number;
    quality: MetricQuality;
    thresholds: { label: string; value: number }[];
  }[];
}

export interface TimelineVisualization extends VisualizationBase {
  visualizationType: 'timeline';
  items: {
    scope: MetricScope;
    label: string;
    period: PeriodPoint;
    severity: string;
    status: string;
    resolutionReason: string | null;
    observedSeconds: number;
    quality: MetricQuality;
  }[];
}

export interface HeatmapVisualization extends VisualizationBase {
  visualizationType: 'heatmap';
  floor: Floor;
  zones: { layout: ZoneLayout; value: number | null; quality: MetricQuality }[];
}

export type Visualization =
  | SeriesVisualization
  | HistogramVisualization
  | GaugeVisualization
  | TimelineVisualization
  | HeatmapVisualization;
