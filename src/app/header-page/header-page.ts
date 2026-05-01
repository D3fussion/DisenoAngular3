import { Component, computed, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { StorageService } from '../storage';

@Component({
  selector: 'app-header-page',
  standalone: true,
  templateUrl: './header-page.html',
  styleUrl: './header-page.css',
})
export class HeaderPage {
  private imagenesSignal!: Signal<any[]>;

  totalFavoritas = computed(() =>
    this.imagenesSignal().reduce((acc, image) => acc + (image.favorites || 0), 0),
  );

  constructor(private storageService: StorageService) {
    this.imagenesSignal = toSignal(this.storageService.watchList('images'), { initialValue: [] });
  }
}
