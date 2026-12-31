import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { MetricQualityView } from './metric-quality';

describe('MetricQualityView', () => {
  beforeEach(() => TestBed.inject(I18nService).setLang('en'));

  it('displays provenance, coverage, stale/partial flags, and warning codes', () => {
    const fixture = TestBed.createComponent(MetricQualityView);
    fixture.componentRef.setInput('value', {
      provenance: 'Derived',
      sampleCount: 12,
      coveredSeconds: 300,
      coveragePercent: 85.5,
      gapCount: 1,
      resetCount: 0,
      baselineCount: 2,
      isPartial: true,
      isStale: true,
      warningCodes: ['LOW_COVERAGE'],
    });
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Derived');
    expect(text).toContain('85.5%');
    expect(text).toContain('Stale');
    expect(text).toContain('Partial data');
    expect(text).toContain('LOW_COVERAGE');
  });
});
