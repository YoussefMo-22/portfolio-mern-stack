import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HomeService } from '../../core/services/home.service';
import { IHome } from '../../models/home.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  homeData!: IHome;
  isLoading = true;
  errorMessage = '';
  statusMessage: string | null = null;
  statusType: 'success' | 'error' | null = null;

  constructor(private homeService: HomeService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadHomeData();
  }

  loadHomeData() {
    this.isLoading = true;
    this.homeService.getHome().subscribe({
      next: (data) => {
        this.homeData = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching home data:', err);
        this.errorMessage = 'Failed to load home data.';
        this.isLoading = false;
      }
    });
  }
}
