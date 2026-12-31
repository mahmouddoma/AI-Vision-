import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EMPTY, Observable, expand, reduce, timeout } from 'rxjs';
import { RUNTIME_CONFIG } from '@core/config/runtime-config';
import { Page, Query, ReportFilter } from '@core/models';
import { queryParams, reportQuery } from './query-params';

@Injectable({ providedIn: 'root' })
export class Api {
  private readonly http = inject(HttpClient);
  readonly config = inject(RUNTIME_CONFIG);

  get<T>(path: string, query: Query = {}): Observable<T> {
    return this.http
      .get<T>(`${this.config.apiBaseUrl}/${path}`, { params: queryParams(query) })
      .pipe(timeout(15000));
  }

  post<T>(path: string, body: unknown): Observable<T> {
    return this.http.post<T>(`${this.config.apiBaseUrl}/${path}`, body).pipe(timeout(15000));
  }

  put<T>(path: string, body: unknown): Observable<T> {
    return this.http.put<T>(`${this.config.apiBaseUrl}/${path}`, body).pipe(timeout(15000));
  }

  patch<T>(path: string, body: unknown): Observable<T> {
    return this.http.patch<T>(`${this.config.apiBaseUrl}/${path}`, body).pipe(timeout(15000));
  }

  delete(path: string, query: Query): Observable<void> {
    return this.http
      .delete<void>(`${this.config.apiBaseUrl}/${path}`, { params: queryParams(query) })
      .pipe(timeout(15000));
  }

  status(path: string, isActive: boolean, rowVersion: string): Observable<void> {
    return this.http
      .patch<void>(`${this.config.apiBaseUrl}/${path}/status`, { isActive, rowVersion })
      .pipe(timeout(15000));
  }

  all<T>(path: string, query: Query = {}): Observable<T[]> {
    return this.get<Page<T>>(path, { ...query, page: 1, pageSize: 100 }).pipe(
      expand((page) =>
        page.page < page.totalPages
          ? this.get<Page<T>>(path, { ...query, page: page.page + 1, pageSize: 100 })
          : EMPTY,
      ),
      reduce((items, page) => [...items, ...page.items], [] as T[]),
    );
  }

  report<T>(path: string, filter: ReportFilter, extra: Query = {}): Observable<T> {
    return this.get<T>(`analytics/${path}`, { ...reportQuery(filter), ...extra });
  }
}
