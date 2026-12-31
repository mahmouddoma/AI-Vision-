import { Interval, SourceType, UiError } from './common.model';
import { DataQuality } from './quality.model';

export interface ReportFilter {
  siteId?: string;
  cameraId?: string;
  zoneId?: string;
  from?: string;
  to?: string;
  interval?: Interval;
  sourceType?: SourceType;
  sessionId?: string;
  fromSourceTimeMs?: number;
  toSourceTimeMs?: number;
  videoLoop?: number | 'unmarked';
}

export interface ReportPeriod {
  videoLoop?: number | null;
  sessionId?: string;
  sourceType: SourceType;
  timeBasis: string;
  interval: Interval;
  timeZoneId: string;
  from: string | null;
  to: string | null;
  fromSourceTimeMs: number | null;
  toSourceTimeMs: number | null;
}

export interface PeriodPoint {
  startUtc: string | null;
  endUtc: string | null;
  localStart: string | null;
  startSourceTimeMs: number | null;
  endSourceTimeMs: number | null;
}

export interface TrafficTotals {
  arrivals: number;
  departures: number;
  entries: number;
  exits: number;
  wrongWayIn: number;
  wrongWayOut: number;
  wrongWayEvents: number;
}

export interface ZonePeriod {
  period: PeriodPoint;
  averageOccupancy: number | null;
  peakOccupancy: number | null;
  peakAtUtc: string | null;
  peakAtSourceTimeMs: number | null;
  traffic: TrafficTotals;
  dataQuality: DataQuality;
}

export interface OccupancyZone {
  zoneId: string;
  zoneName: string;
  averageOccupancy: number | null;
  peakOccupancy: number | null;
  peakAtUtc: string | null;
  peakAtSourceTimeMs: number | null;
  peakHour: ZonePeriod | null;
  capacity: number | null;
  peakUtilizationPercent: number | null;
  coveragePercent: number;
  observationDurationSeconds: number;
  dataQuality: DataQuality;
  series: ZonePeriod[];
}

export interface ZoneResult extends Omit<
  OccupancyZone,
  'peakHour' | 'coveragePercent' | 'observationDurationSeconds'
> {
  cameraId: string;
  averageUtilizationPercent: number | null;
  reportedAverageDwellSeconds: number | null;
  longestActiveDwellSeconds: number | null;
  estimatedCompletedVisits: number;
  estimatedTotalDwellSeconds: number | null;
  estimatedHistoricalAverageDwellSeconds: number | null;
  uncertainVisits: number;
  traffic: TrafficTotals;
}

export interface ReportResult {
  period: ReportPeriod;
  zones: ZoneResult[];
}

export interface RankingRow {
  rank: number;
  zoneId: string;
  zoneName: string;
  value: number;
  dataQuality: DataQuality;
}

export interface RankingReport {
  period: ReportPeriod;
  metric: string;
  unit: string;
  items: RankingRow[];
}

export interface OverviewReport {
  period: ReportPeriod;
  mostVisitedZone: RankingRow | null;
  topEntryZone: RankingRow | null;
  mostDepartedZone: RankingRow | null;
  topExitZone: RankingRow | null;
  mostCrowdedZone: RankingRow | null;
  peakOccupancy: RankingRow | null;
  longestActiveStay: RankingRow | null;
  estimatedHistoricalDwell: RankingRow | null;
  highestWrongWayZone: RankingRow | null;
  observedZoneAverageOccupancy: number | null;
  traffic: TrafficTotals;
  dataQuality: DataQuality;
}

export interface OccupancyReport {
  period: ReportPeriod;
  zones: OccupancyZone[];
}

export interface UtilizationReport {
  period: ReportPeriod;
  zones: {
    zoneId: string;
    zoneName: string;
    capacity: number | null;
    averageUtilizationPercent: number | null;
    peakUtilizationPercent: number | null;
    dataQuality: DataQuality;
  }[];
}

export interface PeakHoursReport {
  period: ReportPeriod;
  zones: {
    zoneId: string;
    zoneName: string;
    occupancy: ZonePeriod | null;
    arrivals: ZonePeriod | null;
    entries: ZonePeriod | null;
    departures: ZonePeriod | null;
    wrongWayEvents: ZonePeriod | null;
  }[];
}

export interface TrafficZone {
  zoneId: string;
  zoneName: string;
  traffic: TrafficTotals;
  dataQuality: DataQuality;
  series: ZonePeriod[];
}

export interface TrafficReport {
  period: ReportPeriod;
  totals: TrafficTotals;
  zones: TrafficZone[];
}

export interface DwellReport {
  period: ReportPeriod;
  zones: Pick<
    ZoneResult,
    | 'zoneId'
    | 'zoneName'
    | 'reportedAverageDwellSeconds'
    | 'longestActiveDwellSeconds'
    | 'estimatedCompletedVisits'
    | 'estimatedTotalDwellSeconds'
    | 'estimatedHistoricalAverageDwellSeconds'
    | 'uncertainVisits'
    | 'dataQuality'
  >[];
}

export interface WrongWayReport {
  period: ReportPeriod;
  wrongWayIn: number;
  wrongWayOut: number;
  wrongWayEvents: number;
  highestWrongWayZone: RankingRow | null;
  zones: TrafficZone[];
}

export interface StaffPoint {
  period: PeriodPoint;
  averageStaffCount: number | null;
  peakStaffCount: number | null;
  dataQuality: DataQuality;
}

export interface StaffCamera {
  cameraId: string;
  cameraName: string;
  latestStaffCount: number | null;
  lastReceivedAtUtc: string | null;
  averageStaffCount: number | null;
  peakStaffCount: number | null;
  dataQuality: DataQuality;
  series: StaffPoint[];
}

export interface StaffReport {
  period: ReportPeriod;
  cameras: StaffCamera[];
}

export type ReportStatus = 'idle' | 'loading' | 'refreshing' | 'success' | 'error';

export type SafeReportOutcome<T> =
  { status: 'success'; data: T; error: null } | { status: 'error'; data: null; error: UiError };

export interface ReportSlice<T> {
  status: ReportStatus;
  data: T | null;
  error: UiError | null;
  updatedAt: string | null;
  stale: boolean;
}
