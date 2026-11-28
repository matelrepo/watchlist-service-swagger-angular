import { Component, signal } from '@angular/core';
import {WatchlistComponent} from './watchlist-component/watchlist-component';

@Component({
  imports: [WatchlistComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('watchlist-web');
}
