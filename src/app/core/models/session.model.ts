import { SourceType } from './common.model';
import { ReportResult, StaffReport } from './analytics.model';

export interface Session {
  lastVideoLoop?: number | null;
  id: string;
  cameraId: string;
  cameraName: string;
  externalSessionId: string;
  sourceType: SourceType;
  sourceName: string;
  status: string;
  firstSequence: number;
  lastSequence: number;
  firstSourceTimeMs: number | null;
  lastSourceTimeMs: number | null;
  firstSourceTimestampUtc: string;
  lastSourceTimestampUtc: string;
  startedAtUtc: string;
  lastReceivedAtUtc: string;
  endedAtUtc: string | null;
  createdAtUtc: string;
}

export interface SessionReport {
  availableVideoLoops?: (number | null)[];
  session: Session;
  analytics: ReportResult;
  staff: StaffReport;
  untimedVideoObservations: number;
}
