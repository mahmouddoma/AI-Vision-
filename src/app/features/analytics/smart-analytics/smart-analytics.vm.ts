import {
  ChartPoint,
  CongestionHistory,
  CongestionReport,
  DwellDistributionReport,
  FlowReport,
  InsightsReport,
  MetricQuality,
  QualityReport,
  UiError,
  Visualization,
} from '@core/models';

export interface SmartChartState {
  value: Visualization | null;
  loading: boolean;
  error: UiError | null;
}

export type FlowZoneRow = FlowReport['zones'][number] & {
  effectiveArrivalsRate: number | null;
  effectiveDeparturesRate: number | null;
};

export interface FlowVm {
  report: FlowReport;
  zones: FlowZoneRow[];
  filteredZones: FlowZoneRow[];
  avgArrivals: number | null;
  avgDepartures: number | null;
  netBalance: number;
  peakZoneName: string;
  activeZone: FlowZoneRow | null;
  activeZoneId: string | null;
  chartPoints: ChartPoint[];
  hasBuckets: boolean;
}

export interface CongestionVm {
  report: CongestionReport;
  zones: CongestionReport['zones'];
  activeZone: CongestionReport['zones'][number] | null;
  activeZoneId: string | null;
  maxPeakUtil: number | null;
  totalWarnSec: number;
  totalCritSec: number;
  effectiveActive: number;
  history?: CongestionHistory;
  historyItems: CongestionHistory['episodes']['items'];
  selectedEpisode: CongestionHistory['episodes']['items'][number] | null;
}

export interface DwellVm {
  report: DwellDistributionReport;
  zones: DwellDistributionReport['zones'];
  threshold: number;
  overallAvgDwell: number | null;
  longestActive: number | null;
  totalLongStay: number;
  highestDwellZone: string;
  activeZone: DwellDistributionReport['zones'][number] | null;
  activeZoneId: string | null;
  histogramPoints: ChartPoint[];
  hasBins: boolean;
}

export interface QualityCameraRow {
  camera: QualityReport['cameras'][number];
  name: string;
  freshness: string;
  latestFps: number | null;
  avgFps: number | null;
  totalMissing: number;
  avgLatency: number | null;
  bucketCount: number;
  lastReceivedAtUtc: string | null;
}

export interface QualityVm {
  report: QualityReport;
  cameras: QualityReport['cameras'];
  cameraRows: QualityCameraRow[];
  filteredCameraRows: QualityCameraRow[];
  freshCount: number;
  totalCount: number;
  avgFps: number | null;
  totalMissing: number;
  avgLatency: number | null;
  rejections: { reason: string; count: number }[];
  selectedCamera: QualityReport['cameras'][number] | null;
  paginatedBuckets: QualityReport['cameras'][number]['buckets'];
  bucketPage: number;
  totalBucketPages: number;
  totalBuckets: number;
}

export interface InsightsVm {
  report: InsightsReport;
  items: InsightsReport['items'];
  filteredItems: InsightsReport['items'];
  totalCount: number;
  criticalCount: number;
  warningCount: number;
  infoCount: number;
  coveragePercent: number | null;
  quality: MetricQuality;
  selectedInsight: InsightsReport['items'][number] | null;
  hasItems: boolean;
}

export type DrawerZone =
  | FlowZoneRow
  | CongestionReport['zones'][number]
  | DwellDistributionReport['zones'][number];

export function formatSmartSeconds(
  sec: number | null | undefined,
  num: (value: number | null | undefined, digits?: number) => string,
): string {
  if (sec == null) return 'N/A';
  if (sec < 60) return `${num(sec)}s`;
  if (sec < 3600) {
    const m = Math.floor(sec / 60);
    const s = Math.round(sec % 60);
    return `${m}m ${s}s`;
  }
  const h = Math.floor(sec / 3600);
  const m = Math.round((sec % 3600) / 60);
  return `${h}h ${m}m`;
}
