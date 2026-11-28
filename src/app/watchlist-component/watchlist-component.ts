import {Component, inject, OnInit, signal} from '@angular/core';
import {HttpErrorResponse} from '@angular/common/http';
import {formatApiError, WatchlistItem} from '../models/watchlist.model';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {WatchlistService} from '../services/watchlist.service';

@Component({
  imports: [
    ReactiveFormsModule
  ],
  selector: 'app-watchlist-component',
  styleUrl: './watchlist-component.css',
  templateUrl: './watchlist-component.html',
})
export class WatchlistComponent implements OnInit{
  private readonly watchlistService = inject(WatchlistService);
  private readonly fb = inject(FormBuilder);

  readonly items = signal<WatchlistItem[]>([]);
  readonly errorMessage = signal<string | null>(null);
  readonly loading = signal<boolean>(false);

  // Keep client hints light so you can also test backend 400 validation errors
  readonly form = this.fb.nonNullable.group({
    symbol: ['', [Validators.required]],
    targetPrice: [0, [Validators.required]],
    note: [''],
  });

  ngOnInit(): void {
    this.loadWatchlist();
  }

  loadWatchlist(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.watchlistService.listItems().subscribe({
      next: (data) => {
        this.items.set(data);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage.set(formatApiError(err));
        this.loading.set(false);
      },
    });
  }

  onAdd(): void {
    this.errorMessage.set(null);
    const raw = this.form.getRawValue();

    this.watchlistService
      .addItem({
        symbol: raw.symbol,
        targetPrice: Number(raw.targetPrice),
        note: raw.note.trim() ? raw.note.trim() : null,
      })
      .subscribe({
        next: (created) => {
          this.items.update((list) => [...list, created]);
          this.form.reset({ symbol: '', targetPrice: 0, note: '' });
        },
        error: (err: HttpErrorResponse) => {
          this.errorMessage.set(formatApiError(err));
        },
      });
  }

  onDelete(id: string): void {
    this.errorMessage.set(null);

    this.watchlistService.deleteById(id).subscribe({
      next: () => {
        this.items.update((list) => list.filter((item) => item.id !== id));
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage.set(formatApiError(err));
      },
    });
  }
}
