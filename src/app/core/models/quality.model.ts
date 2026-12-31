export interface DataQuality {
  kind: string;
  sampleCount: number;
  coveragePercent: number;
  observationDurationSeconds: number;
  counterResetCount: number;
  baselineCount: number;
  gapCount: number;
}

export interface MetricQuality {
  provenance: string;
  sampleCount: number;
  coveredSeconds: number;
  coveragePercent: number;
  gapCount: number;
  resetCount: number;
  baselineCount: number;
  isPartial: boolean;
  isStale: boolean;
  warningCodes: string[];
}
