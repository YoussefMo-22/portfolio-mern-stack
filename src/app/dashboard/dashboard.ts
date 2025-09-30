import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  asideOpen = false;
  isMobile = false;

  ngOnInit() {
    this.checkScreenSize();
  }

  // Detect screen resize
  @HostListener('window:resize')
  onResize() {
    this.checkScreenSize();
  }

  checkScreenSize() {
    this.isMobile = window.innerWidth <= 991; 
    if (this.isMobile) {
      this.asideOpen = false; 
    } else {
      this.asideOpen = true;
    }
  }

  toggleAside() {
    this.asideOpen = !this.asideOpen;
  }

  closeAsideOnMobile() {
    if (this.isMobile) {
      this.asideOpen = false;
    }
  }

}
