import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { AppContext } from '@core/state/app-context.service';
import { SystemHealthStore } from '@core/state/system-health.store';
import { SystemHealth } from './system-health';

describe('SystemHealth', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: AppContext, useValue: { refresh: () => undefined } },
        {
          provide: SystemHealthStore,
          useValue: {
            loading: signal(false),
            hasCompletedCheck: signal(true),
            liveness: signal({ status: 'Healthy' }),
            readiness: signal({ status: 'Healthy', database: 'Ready', mqtt: 'Subscribed' }),
            monitoring: signal(null),
            livenessError: signal(null),
            readinessError: signal(null),
            monitoringError: signal(null),
            state: signal({
              overallStatus: 'healthy',
              apiStatus: 'healthy',
              databaseStatus: 'healthy',
              mqttStatus: 'healthy',
              mqttDisabled: false,
              liveDataStatus: 'unknown',
              liveDataMessageKey: null,
              reasonKey: null,
              errorMessage: null,
              lastCheckedAt: null,
              lastAttemptedAt: null,
              isOutdated: false,
            }),
          },
        },
      ],
    });
    TestBed.inject(I18nService).setLang('en');
  });

  it('renders system health page heading and embeds SystemStatus in page mode', () => {
    const fixture = TestBed.createComponent(SystemHealth);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('System health');
    expect(el.querySelector('app-system-status')).toBeTruthy();
  });
});
