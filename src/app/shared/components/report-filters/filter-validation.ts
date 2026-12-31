import { ReportFilter } from '@core/models';

export function validateFilter(filter: ReportFilter): string | null {
  if (filter.sourceType === 'video_file') {
    if (
      filter.videoLoop !== undefined &&
      filter.videoLoop !== 'unmarked' &&
      (!Number.isSafeInteger(filter.videoLoop) || filter.videoLoop < 0)
    )
      return 'Video loop must be a non-negative integer or unmarked.';
    if (!filter.sessionId) return 'Select a recorded-video session.';
    const from = filter.fromSourceTimeMs;
    const to = filter.toSourceTimeMs;
    if (
      (from != null && (!Number.isSafeInteger(from) || from < 0)) ||
      (to != null && (!Number.isSafeInteger(to) || to < 0))
    )
      return 'Video positions must be non-negative milliseconds.';
    if (from != null && to != null && from >= to)
      return 'End position must be after start position.';
  } else {
    const from = Date.parse(filter.from ?? '');
    const to = Date.parse(filter.to ?? '');
    if (!Number.isFinite(from) || !Number.isFinite(to) || from >= to)
      return 'Choose a valid start and end time. End must be later than start.';
    const maxDays = filter.interval === 'minute' ? 7 : 90;
    if (to - from > maxDays * 86400000)
      return `Choose a range up to ${maxDays} days for this interval (backend defaults).`;
  }
  return null;
}
