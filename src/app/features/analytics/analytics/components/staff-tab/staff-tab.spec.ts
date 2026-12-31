import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { StaffReport } from '@core/models';
import { StaffTab } from './staff-tab';

describe('StaffTab', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('renders a chart card per camera in the staff report', () => {
    const fixture = TestBed.createComponent(StaffTab);
    const report: StaffReport = {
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
      cameras: [
        {
          cameraId: 'cam-1',
          cameraName: 'Gate Camera',
          latestStaffCount: 2,
          lastReceivedAtUtc: '2026-11-19T00:00:00Z',
          averageStaffCount: 2,
          peakStaffCount: 3,
          dataQuality: {
            kind: 'Reported',
            sampleCount: 5,
            coveragePercent: 100,
            observationDurationSeconds: 60,
            counterResetCount: 0,
            baselineCount: 0,
            gapCount: 0,
          },
          series: [],
        },
      ],
    };
    fixture.componentRef.setInput('report', report);
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Gate Camera');
  });
});
