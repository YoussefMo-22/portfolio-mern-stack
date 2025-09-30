import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IProject } from '../../models/project.model';
import { CommonModule } from '@angular/common';
import { ProjectsService } from '../../core/services/projects.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class Projects implements OnInit {
  projectsData!: IProject[];
  isLoading = true;
  errorMessage = '';
  statusMessage: string | null = null;
  statusType: 'success' | 'error' | null = null;

  constructor(private projectsService: ProjectsService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.isLoading = true;
    this.projectsService.getAll().subscribe({
      next: (data) => {
        this.projectsData = data;
        this.isLoading = false;
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        console.error('Error fetching projects:', err);
        this.errorMessage = 'Failed to load projects.';
        this.isLoading = false;
      }
    });
  }

  getValidUrl(url: string): string {
    if (!url) return '';
    return url.startsWith('http://') || url.startsWith('https://') ? url : `https://${url}`;
  }

}
