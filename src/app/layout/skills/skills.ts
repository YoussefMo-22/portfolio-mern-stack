import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ISkill } from '../../models/skill.model';
import { CommonModule } from '@angular/common';
import { SkillsService } from '../../core/services/skills.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrls: ['./skills.css']
})
export class Skills implements OnInit {
  skills: ISkill[] = [];
  loading = true;
  error: string | null = null;
  statusMessage: string | null = null;
  statusType: 'success' | 'error' | null = null;

  constructor(private skillsService: SkillsService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadSkills();
  }

  loadSkills() {
    this.loading = true;
    this.skillsService.getSkills().subscribe({
      next: (data) => {
        this.skills = data;
        this.loading = false;
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        console.error('Error fetching skills:', err);
        this.error = 'Failed to load skills';
        this.loading = false;
      }
    });
  }

  getCategories(): string[] {
    return [...new Set(this.skills.map(skill => skill.category))];
  }

  getSkillsByCategory(category: string): ISkill[] {
    return this.skills.filter(skill => skill.category === category);
  }

}
