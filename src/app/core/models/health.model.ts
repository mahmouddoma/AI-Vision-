import { UiError } from './common.model';
import { MonitoringStatus } from './live.model';

export type SystemHealthLevel = 'checking' | 'healthy' | 'degraded' | 'unhealthy' | 'unknown';

export interface HealthPayload {
  status?: string | null;
  database?: string | null;
  mqtt?: string | null;
}

export interface SystemHealthInput {
  authorized: boolean;
  loading: boolean;
  hasCompletedCheck: boolean;
  liveness: HealthPayload | null;
  readiness: HealthPayload | null;
  monitoring: MonitoringStatus | null;
  livenessError: UiError | null;
  readinessError: UiError | null;
  monitoringError: UiError | null;
  lastCheckedAt: string | null;
  lastAttemptedAt: string | null;
}

export interface SystemHealthState {
  overallStatus: SystemHealthLevel;
  apiStatus: SystemHealthLevel;
  databaseStatus: SystemHealthLevel;
  mqttStatus: SystemHealthLevel;
  mqttDisabled: boolean;
  liveDataStatus: SystemHealthLevel;
  liveDataMessageKey: string | null;
  reasonKey: string | null;
  errorMessage: string | null;
  lastCheckedAt: string | null;
  lastAttemptedAt: string | null;
  isOutdated: boolean;
}
