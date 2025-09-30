import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IAbout } from '../../models/about.model';
import { AboutService } from '../../core/services/about.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About implements OnInit {
  aboutData: IAbout | null = null;
  loading = true;
  error = '';
  statusMessage: string | null = null;
  statusType: 'success' | 'error' | null = null;

  constructor(private aboutService: AboutService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadAbout();
  }

  loadAbout(): void {
    this.loading = true;
    this.aboutService.getAbout().subscribe({
      next: (data) => {
        this.aboutData = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching About:', err);
        this.error = 'Failed to load About section.';
        this.loading = false;
      }
    });
  }
}
