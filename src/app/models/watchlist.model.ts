import { HttpErrorResponse } from '@angular/common/http';

export interface WatchlistItem {
  id: string;
  symbol: string;
  targetPrice: number;
  note: string | null;
  createdAt: string;
}

export interface AddWatchlistItemRequest {
  symbol: string;
  targetPrice: number;
  note?: string | null;
}

export interface ApiProblemDetail {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  errors?: Record<string, string>;
}

export function formatApiError(err: HttpErrorResponse): string {
  const body = err.error as ApiProblemDetail | null;

  if (body?.errors && Object.keys(body.errors).length > 0) {
    return Object.entries(body.errors)
      .map(([field, msg]) => `${field}: ${msg}`)
      .join(' | ');
  }

  if (body?.detail) {
    return body.detail;
  }

  if (err.status === 0) {
    return 'Unable to reach the backend server (http://localhost:8080).';
  }

  return `Request failed (${err.status}).`;
}
