export interface Page<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface CatalogEntity {
  id: string;
  name: string;
  description: string | null;
  isActive: boolean;
  createdAtUtc: string;
  updatedAtUtc: string;
  rowVersion: string;
}

export interface MetricScope {
  siteId: string;
  cameraId: string | null;
  zoneId: string | null;
}

export type SourceType = 'live' | 'video_file';
export type Interval = 'minute' | 'hour' | 'day';

export interface ApiProblem {
  status?: number;
  detail?: string;
  code?: string;
  traceId?: string;
  errors?: Record<string, string[]>;
}

export interface UiError {
  status?: number;
  title: string;
  message: string;
  traceId?: string;
  code?: string;
  conflict: boolean;
  fields: Record<string, string[]>;
}

export type Query = Record<string, string | number | boolean | null | undefined>;
