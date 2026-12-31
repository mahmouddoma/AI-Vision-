import { AlertRuleWrite } from '@core/models';

export function ruleError(value: AlertRuleWrite): string | null {
  const zoneScoped = ['Congestion', 'LongStay', 'WrongWaySpike'].includes(value.kind);
  if (
    !value.name.trim() ||
    value.name.trim().length > 160 ||
    !value.siteId ||
    !value.cameraId ||
    zoneScoped !== !!value.zoneId
  )
    return 'Provide a name and a matching camera or zone scope.';
  if (
    !Number.isFinite(value.threshold) ||
    value.threshold <= 0 ||
    value.threshold > 1e9 ||
    (value.kind === 'CameraNoRecentData' && (value.allowVideo || value.threshold > 86400))
  )
    return 'Check the positive threshold and supported video setting.';
  if (
    ![
      value.windowSeconds,
      value.minimumObservedSeconds,
      value.recoverySeconds,
      value.cooldownSeconds ?? 0,
    ].every(Number.isInteger) ||
    value.windowSeconds < 1 ||
    value.windowSeconds > 3600 ||
    value.minimumObservedSeconds < 0 ||
    value.minimumObservedSeconds > value.windowSeconds ||
    value.recoverySeconds < 1 ||
    value.recoverySeconds > value.windowSeconds ||
    (value.cooldownSeconds != null &&
      (value.cooldownSeconds < 0 || value.cooldownSeconds > 86400)) ||
    (value.minimumCoveragePercent != null &&
      (!Number.isFinite(value.minimumCoveragePercent) ||
        value.minimumCoveragePercent <= 0 ||
        value.minimumCoveragePercent > 100))
  )
    return 'Check window, observed duration, recovery, cooldown and coverage.';
  return null;
}
