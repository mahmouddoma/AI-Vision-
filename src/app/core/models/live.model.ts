import { UiError } from './common.model';

export interface MonitoringStatus {
  registeredCameras: number;
  activeCameras: number;
  fresh: number;
  stale: number;
  noRecentData: number;
  neverReceived: number;
  ended: number;
  mqttEnabled: boolean;
  mqttSubscribed: boolean;
  checkedAtUtc: string;
}

export interface LiveZone {
  zoneId: string;
  cameraId: string;
  externalZoneId: string;
  zoneName: string;
  isActive: boolean;
  sessionId: string | null;
  sequence: number | null;
  stateVersion: number | null;
  previousSession: boolean;
  dataFreshness: string;
  occupancy: number | null;
  zoneArrivals: number | null;
  zoneDepartures: number | null;
  entry: number | null;
  exit: number | null;
  wrongWayIn: number | null;
  wrongWayOut: number | null;
  reportedAverageDwellSeconds: number | null;
  longestActiveDwellSeconds: number | null;
  activeVisitorsCount: number | null;
  capacity: number | null;
  warningThresholdPercent: number;
  criticalThresholdPercent: number;
  utilizationPercent: number | null;
  capacityStatus: string | null;
  lastUpdatedAtUtc: string | null;
}

export interface LiveCamera {
  cameraId: string;
  siteId: string;
  externalCameraId: string;
  cameraName: string;
  isActive: boolean;
  sessionId: string | null;
  lastSequence: number | null;
  sourceType: string | null;
  analyticsStatus: string | null;
  dataFreshness: string;
  processingFps: number | null;
  staffCount: number | null;
  lastReceivedAtUtc: string | null;
  stateVersion: number | null;
  zones: LiveZone[];
}

export interface LiveSite {
  siteId: string;
  siteName: string;
  isActive: boolean;
  cameras: LiveCamera[];
}

export interface CameraEvent {
  cameraId: string;
  siteId: string;
  sessionId: string;
  stateVersion: number;
  receivedAtUtc: string;
  sequence?: number;
  sourceType?: string;
  analyticsStatus?: string;
  dataFreshness?: string;
  processingFps?: number | null;
  staffCount?: number | null;
}

export interface ZoneEvent {
  cameraId: string;
  zoneId: string;
  sessionId: string;
  sequence: number;
  stateVersion: number;
  occupancy: number | null;
  arrivals: number | null;
  departures: number | null;
  entry: number | null;
  exit: number | null;
  wrongWayIn: number | null;
  wrongWayOut: number | null;
  reportedAverageDwellSeconds: number | null;
  activeVisitorsCount: number | null;
  longestActiveDwellSeconds: number | null;
  receivedAtUtc: string;
}

export interface FeedState {
  cameras: LiveCamera[];
  loading: boolean;
  error: UiError | null;
  refreshedAt: string | null;
}

export type LiveOccupancyStatus = 'complete' | 'partial' | 'unavailable';

export interface LiveOccupancyOptions {
  disconnected?: boolean;
}

export interface LiveOccupancySummary {
  observedOccupancy: number | null;
  status: LiveOccupancyStatus;
  includedZones: number;
  excludedZones: number;
  totalCameras: number;
  monitoredCameras: number;
  freshCameras: number;
  staleCameras: number;
  noRecentDataCameras: number;
  otherExcludedCameras: number;
  hasIncompleteCoverage: boolean;
  isDisconnected: boolean;
}

export interface LiveOccupancyPresentation {
  statusBadge: 'PartialData' | 'Disconnected' | 'Unavailable' | null;
  descriptionKey: string;
  descriptionParams: Record<string, number>;
}
