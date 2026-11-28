import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {AddWatchlistItemRequest, WatchlistItem} from '../models/watchlist.model';

@Injectable({
  providedIn: 'root',
})
export class WatchlistService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/api/watchlist';

  listItems(): Observable<WatchlistItem[]> {
    return this.http.get<WatchlistItem[]>(this.baseUrl);
  }

  getById(id: string): Observable<WatchlistItem> {
    return this.http.get<WatchlistItem>(`${this.baseUrl}/${id}`);
  }

  addItem(request: AddWatchlistItemRequest): Observable<WatchlistItem> {
    return this.http.post<WatchlistItem>(this.baseUrl, request);
  }

  deleteById(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
