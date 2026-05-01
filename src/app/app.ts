import { Component, signal } from '@angular/core';
import { HeaderPage } from './header-page/header-page';
import { FooterPage } from './footer-page/footer-page';
import { UploadImage } from './upload-image/upload-image';
import { ImageGrid } from './image-grid/image-grid';

@Component({
  selector: 'app-root',
  imports: [HeaderPage, FooterPage, UploadImage, ImageGrid],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('galeria-de-imagenes');
}
