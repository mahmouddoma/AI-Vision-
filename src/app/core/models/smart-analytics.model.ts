import { MetricScope, Page } from './common.model';
import { PeriodPoint, ReportPeriod, TrafficTotals } from './analytics.model';
import { MetricQuality } from './quality.model';

export interface FlowBucket {
  period: PeriodPoint;
  observedCounts: TrafficTotals | null;
  eventsPerMinute: {
    arrivals: number;
    departures: number;
    entries: number;
    exits: number;
    wrongWayIn: number;
    wrongWayOut: number;
  } | null;
  trafficBalance: number | null;
  averageOccupancy: number | null;
  peakOccupancy: number | null;
  peakAtUtc: string | null;
  peakAtSourceTimeMs: number | null;
  quality: MetricQuality;
}

export interface FlowReport {
  period: ReportPeriod;
  zones: { scope: MetricScope; zoneName: string; total: FlowBucket; buckets: FlowBucket[] }[];
}

export interface CongestionReport {
  period: ReportPeriod;
  zones: {
    scope: MetricScope;
    zoneName: string;
    averageUtilizationPercent: number | null;
    peakUtilizationPercent: number | null;
    aboveWarningSeconds: number | null;
    aboveCriticalSeconds: number | null;
    quality: MetricQuality;
    episodes: {
      period: PeriodPoint;
      severity: string;
      aboveWarningSeconds: number;
      aboveCriticalSeconds: number;
      status: string;
      resolutionReason: string | null;
    }[];
  }[];
}

export interface CongestionHistory {
  period: ReportPeriod;
  episodes: Page<{
    id: string;
    scope: MetricScope;
    sessionId: string;
    videoLoop: number | null;
    period: PeriodPoint;
    severity: string;
    status: string;
    resolutionReason: string;
    ruleVersion: string;
    capacity: number;
    warningThresholdPercent: number;
    criticalThresholdPercent: number;
    minimumObservedSeconds: number;
    aboveWarningSeconds: number;
    aboveCriticalSeconds: number;
    quality: MetricQuality;
  }>;
}

export interface DwellBin {
  lowerSeconds: number;
  upperSeconds: number | null;
  count: number;
}

export interface DwellDistributionReport {
  period: ReportPeriod;
  longStayThresholdSeconds: number;
  evaluatedAtUtc: string;
  zones: {
    scope: MetricScope;
    zoneName: string;
    activeCount: number | null;
    longStayActiveCount: number | null;
    longestActiveDwellSeconds: number | null;
    estimatedCompletedCount: number | null;
    estimatedCompletedTotalDwellSeconds: number | null;
    estimatedCompletedAverageDwellSeconds: number | null;
    uncertainCount: number | null;
    activeBins: DwellBin[] | null;
    estimatedCompletedBins: DwellBin[] | null;
    activeQuality: MetricQuality;
    completedQuality: MetricQuality;
    activeObservedAtUtc: string | null;
  }[];
}

export interface QualityReport {
  period: ReportPeriod;
  cameras: {
    scope: MetricScope;
    cameraName: string;
    freshness: string;
    lastReceivedAtUtc: string | null;
    latestProcessingFps: number | null;
    buckets: {
      period: PeriodPoint;
      averageStaffCount: number | null;
      peakStaffCount: number | null;
      averageFps: number | null;
      minimumFps: number | null;
      maximumFps: number | null;
      missingSequences: number | null;
      averageSourceToReceiptMs: number | null;
      latencySampleCount: number;
      quality: MetricQuality;
    }[];
  }[];
  rejections: { reason: string; count: number }[] | null;
}

export interface InsightsReport {
  period: ReportPeriod;
  quality: MetricQuality;
  items: {
    insightKey: string;
    severity: string;
    title: string;
    description: string;
    metricKey: string;
    value: number;
    unit: string;
    scope: MetricScope;
    period: ReportPeriod;
    observationWindow: PeriodPoint;
    quality: MetricQuality;
    generatedAtUtc: string;
  }[];
}
