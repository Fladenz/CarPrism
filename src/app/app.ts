import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  carImages = [
    "https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=2070&auto=format&fit=crop"
  ];
  currentIndex = 0;

  ngAfterViewInit() {
    const carImgElement = document.getElementById('car-img') as HTMLImageElement;
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    if (carImgElement) {
      carImgElement.src = this.carImages[this.currentIndex];
      carImgElement.onload = function() {
        carImgElement.classList.add('loaded');
      };
    }
    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        this.currentIndex = (this.currentIndex === 0) ? this.carImages.length - 1 : this.currentIndex - 1;
        this.updateImage();
      });
    }
    if (btnNext) {
      btnNext.addEventListener('click', () => {
        this.currentIndex = (this.currentIndex === this.carImages.length - 1) ? 0 : this.currentIndex + 1;
        this.updateImage();
      });
    }
  }

  updateImage() {
    const carImgElement = document.getElementById('car-img') as HTMLImageElement;
    if (carImgElement) {
      carImgElement.classList.remove('loaded');
      setTimeout(() => {
        carImgElement.src = this.carImages[this.currentIndex];
      }, 300);
    }
  }
}
