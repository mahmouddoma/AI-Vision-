import { HttpErrorResponse } from '@angular/common/http';
import { ApiProblem, UiError } from '@core/models';

export const API_ERROR_MESSAGES: Readonly<Record<number, string>> = {
  0: 'The analytics server could not be reached. Check that it is running and allows this app through CORS, then retry.',
  400: 'Check the highlighted fields or adjust the report filters.',
  401: 'Your session has expired. Sign in again to continue.',
  403: 'You do not have permission to access this site or perform this action.',
  404: 'This record is no longer available. Refresh the list to continue.',
  409: 'This record changed or its identifier is already in use. Reload the latest record before trying again.',
  503: 'The backend is not ready. Check its database and MQTT services, then retry.',
};

export function apiError(error: unknown): UiError {
  const http = error instanceof HttpErrorResponse ? error : null;
  const problem: ApiProblem = http?.error && typeof http.error === 'object' ? http.error : {};
  const status = http?.status;
  return {
    status,
    title:
      status === 409
        ? 'Update needs your attention'
        : status === 404
          ? 'Record not found'
          : 'Unable to load data',
    message:
      status && status < 500 && problem.detail
        ? problem.detail
        : (API_ERROR_MESSAGES[status ?? 0] ?? 'Something went wrong on the server. Please retry.'),
    traceId: problem.traceId,
    code: problem.code,
    conflict: status === 409,
    fields: problem.errors ?? {},
  };
}
