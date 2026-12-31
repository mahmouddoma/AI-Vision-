import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { DataQualitySection } from './data-quality-section';
import { QualityVm } from '../../smart-analytics.vm';

describe('DataQualitySection', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('renders camera freshness count and average FPS KPI', () => {
    const fixture = TestBed.createComponent(DataQualitySection);
    const vm: QualityVm = {
      report: {
        period: {
          sourceType: 'live',
          timeBasis: 'utc',
          interval: 'hour',
          timeZoneId: 'UTC',
          from: null,
          to: null,
          fromSourceTimeMs: null,
          toSourceTimeMs: null,
        },
        cameras: [],
        rejections: [],
      },
      cameras: [],
      cameraRows: [],
      filteredCameraRows: [],
      freshCount: 3,
      totalCount: 4,
      avgFps: 24.5,
      totalMissing: 0,
      avgLatency: 120,
      rejections: [],
      selectedCamera: null,
      paginatedBuckets: [],
      bucketPage: 1,
      totalBucketPages: 1,
      totalBuckets: 0,
    };
    fixture.componentRef.setInput('vm', vm);
    fixture.componentRef.setInput('chart', { value: null, loading: false, error: null });
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('3');
    expect(text).toContain('24.5');
  });
});
