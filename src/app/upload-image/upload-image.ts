import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { StorageService } from '../storage';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-upload-image',
  imports: [ReactiveFormsModule, NgClass],
  templateUrl: './upload-image.html',
  styleUrl: './upload-image.css',
})
export class UploadImage {
  newImage: FormGroup;

  private urlPattern =
    /^(?:http(s)?:\/\/)?[\w.-]+(?:\.[\w\.-]+)+[\w\-\._~:/?#[\]@!\$&'\(\)\*\+,;=.]+$/;

  constructor(
    private fb: FormBuilder,
    private storageService: StorageService,
  ) {
    this.newImage = this.fb.group({
      imageURL: ['', [Validators.required, Validators.pattern(this.urlPattern)]],
      title: ['', [Validators.required, Validators.minLength(3)]],
    });
  }

  onSubmit() {
    const data = this.newImage.value;
    data.favorites = 0;

    this.storageService.addItem('images', data);
    this.newImage.reset();
  }
}
