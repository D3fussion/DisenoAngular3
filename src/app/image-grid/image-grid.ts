import { Component } from '@angular/core';
import { StorageService } from '../storage';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-image-grid',
  imports: [AsyncPipe],
  templateUrl: './image-grid.html',
  styleUrl: './image-grid.css',
})
export class ImageGrid {
  images$!: Observable<any[]>;

  constructor(private storageService: StorageService) {
    this.images$ = this.storageService.watchList('images');
  }

  deleteImage(index: number): void {
    this.storageService.removeItemByIndex('images', index);
  }

  favoriteImage(index: number): void {
    const currentImages = this.storageService.getList('images');
    const imageToUpdate = currentImages[index];

    if (imageToUpdate) {
      const updatedImage = { ...imageToUpdate, favorites: imageToUpdate.favorites + 1 };
      this.storageService.updateItemByIndex('images', index, updatedImage);
    }
  }
}
