import { CatalogEntity } from './common.model';

export interface Site extends CatalogEntity {
  code: string;
  timeZoneId: string;
}

export interface Camera extends CatalogEntity {
  siteId: string;
  siteName: string;
  externalCameraId: string;
  zonesCount: number;
  mqttTopic: string;
  lastReceivedAtUtc: string | null;
}

export interface Zone extends CatalogEntity {
  cameraId: string;
  externalZoneId: string;
  capacity: number | null;
  warningThresholdPercent: number;
  criticalThresholdPercent: number;
}

export interface SiteWrite {
  name: string;
  code: string;
  description: string | null;
  timeZoneId: string;
  rowVersion?: string;
}

export interface CameraWrite {
  name: string;
  siteId: string;
  externalCameraId: string;
  description: string | null;
  rowVersion?: string;
}

export interface ZoneWrite {
  name: string;
  externalZoneId: string;
  description: string | null;
  capacity: number | null;
  warningThresholdPercent: number;
  criticalThresholdPercent: number;
  rowVersion?: string;
}
