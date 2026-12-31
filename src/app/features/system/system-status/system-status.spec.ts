import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/i18n/i18n.service';
import { AppContext } from '@core/state/app-context.service';
import { SystemHealthStore } from '@core/state/system-health.store';
import { SystemStatus } from './system-status';

describe('SystemStatus', () => {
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
            monitoring: signal({
              registeredCameras: 4,
              activeCameras: 2,
              fresh: 2,
              stale: 1,
              noRecentData: 1,
              neverReceived: 0,
              ended: 0,
              mqttEnabled: true,
              mqttSubscribed: true,
              checkedAtUtc: '2026-11-19T00:00:00Z',
            }),
            livenessError: signal(null),
            readinessError: signal(null),
            monitoringError: signal(null),
            state: signal({
              overallStatus: 'healthy',
              apiStatus: 'healthy',
              databaseStatus: 'healthy',
              mqttStatus: 'healthy',
              mqttDisabled: false,
              liveDataStatus: 'degraded',
              liveDataMessageKey: 'health.partialFreshCameras',
              reasonKey: null,
              errorMessage: null,
              lastCheckedAt: '2026-11-19T00:00:00Z',
              lastAttemptedAt: '2026-11-19T00:00:00Z',
              isOutdated: false,
            }),
          },
        },
      ],
    });
    TestBed.inject(I18nService).setLang('en');
  });

  it('computes active camera percentage and telemetry donut slices', () => {
    const fixture = TestBed.createComponent(SystemStatus);
    fixture.detectChanges();

    expect(fixture.componentInstance.activePercent()).toBe(50);
    expect(fixture.componentInstance.telemetryMix().total).toBe(4);
  });
});
