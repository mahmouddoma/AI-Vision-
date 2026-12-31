import { validateFilter } from './filter-validation';

describe('ReportFilters validation', () => {
  it('accepts valid live windows and rejects inverted ranges', () => {
    expect(
      validateFilter({
        sourceType: 'live',
        interval: 'hour',
        from: '2026-11-01T00:00:00Z',
        to: '2026-11-02T00:00:00Z',
      }),
    ).toBeNull();

    expect(
      validateFilter({
        sourceType: 'live',
        interval: 'hour',
        from: '2026-11-02T00:00:00Z',
        to: '2026-11-01T00:00:00Z',
      }),
    ).toContain('End must be later than start');
  });

  it('rejects negative video loop or missing video session', () => {
    expect(validateFilter({ sourceType: 'video_file', videoLoop: -1 })).toContain('Video loop');
    expect(validateFilter({ sourceType: 'video_file' })).toContain('session');
  });
});
