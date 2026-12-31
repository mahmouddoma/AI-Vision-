import { HttpParams } from '@angular/common/http';
import { Query, ReportFilter } from '@core/models';

export function queryParams(query: Query): HttpParams {
  let params = new HttpParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== null && value !== undefined && value !== '')
      params = params.set(key, String(value));
  }
  return params;
}

export function reportQuery(filter: ReportFilter): Query {
  const { from, to, fromSourceTimeMs, toSourceTimeMs, sessionId, videoLoop, ...rest } = filter;
  if (filter.sourceType === 'video_file') {
    if (!sessionId) throw new Error('Select a video session before requesting a report.');
    return {
      ...rest,
      sessionId,
      fromSourceTimeMs,
      toSourceTimeMs,
      ...(videoLoop !== undefined ? { videoLoop } : {}),
    };
  }
  return { ...rest, sessionId, from, to };
}
