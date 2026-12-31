import { MetricScope } from './common.model';
import { PeriodPoint, ReportPeriod } from './analytics.model';
import { MetricQuality } from './quality.model';

export type AlertKind =
  | 'Congestion'
  | 'LongStay'
  | 'WrongWaySpike'
  | 'CameraNoRecentData'
  | 'LowFps';

export interface AlertRuleWrite {
  siteId: string;
  cameraId: string;
  zoneId: string | null;
  name: string;
  kind: AlertKind;
  severity: 'Warning' | 'Critical';
  threshold: number;
  minimumObservedSeconds: number;
  recoverySeconds: number;
  windowSeconds: number;
  cooldownSeconds: number | null;
  minimumCoveragePercent: number | null;
  allowVideo: boolean;
  rowVersion?: string;
}

export interface AlertRule extends Omit<
  AlertRuleWrite,
  'siteId' | 'cameraId' | 'zoneId' | 'rowVersion'
> {
  id: string;
  scope: MetricScope;
  isActive: boolean;
  rowVersion: string;
}

export interface AnalyticsAlert {
  id: string;
  ruleId: string;
  scope: MetricScope;
  sessionId: string | null;
  videoLoop: number | null;
  kind: AlertKind;
  severity: string;
  status: 'Active' | 'Acknowledged' | 'Resolved';
  openedAtUtc: string;
  lastObservedAtUtc: string;
  acknowledgedAtUtc: string | null;
  acknowledgedBy: string | null;
  resolvedAtUtc: string | null;
  resolvedBy: string | null;
  resolutionReason: string | null;
  stateVersion: number;
  evidence: {
    period: ReportPeriod;
    conditionWindow: PeriodPoint;
    value: number;
    threshold: number;
    unit: string;
    observedSeconds: number;
    quality: MetricQuality;
    activeVisitCount: number | null;
  };
}

export interface AlertChanged {
  alertId: string;
  siteId: string;
  cameraId: string;
  stateVersion: number;
  status: string;
}
