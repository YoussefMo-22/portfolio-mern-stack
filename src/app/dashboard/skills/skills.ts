import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { SkillsService } from '../../core/services/skills.service';
import { ISkill } from '../../models/skill.model';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills implements OnInit {
  skills: ISkill[] = [];
  skillForm!: FormGroup;
  showModal = false;
  editingSkill: ISkill | null = null;

  statusMessage: string | null = null;
  statusType: 'success' | 'error' | null = null;
  loading = false;

  constructor(private fb: FormBuilder, private skillsService: SkillsService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.loadSkills();
    this.initForm();
  }

  initForm() {
    this.skillForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      level: [50, [Validators.required, Validators.min(0), Validators.max(100)]],
      category: ['Frontend', Validators.required],
    });
  }

  loadSkills() {
  this.skillsService.getSkills().subscribe({
    next: (data) => {
      this.skills = data;
      this.cdr.detectChanges(); 
    },
    error: () => {
      this.statusMessage = 'Failed to load skills.';
      this.statusType = 'error';
    }
  });
}

  openAddModal() {
    this.editingSkill = null;
    this.skillForm.reset({ category: 'Frontend', level: 50 }); 
    this.showModal = true;
  }

  openEditModal(skill: ISkill) {
    this.editingSkill = skill;
    this.skillForm.patchValue(skill);
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.skillForm.reset(); 
  }

  saveSkill() {
    if (this.skillForm.invalid) {
      this.skillForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    if (this.editingSkill) {
      this.skillsService.updateSkill((this.editingSkill as any)._id, this.skillForm.value).subscribe({
        next: (updatedSkill) => {
          this.skills = this.skills.map(s =>
            (s as any)._id === (this.editingSkill as any)._id ? updatedSkill : s
          );

          this.showStatus('Skill updated successfully!', 'success');
          this.closeModal();
        },
        error: (err) => {
          this.showStatus(`Failed to update skill: ${err.error?.message || 'Server error'}`, 'error');
        }
      });
    } else {
      this.skillsService.addSkill(this.skillForm.value).subscribe({
        next: (newSkill) => {
          this.skills.push(newSkill);
          this.showStatus('Skill added successfully!', 'success');
          this.closeModal();
        },
        error: (err) => {
          this.showStatus(`Failed to add skill: ${err.error?.message || 'Server error'}`, 'error');
        }
      });
    }
  }

  confirmDeleteModal = false;
skillToDelete: string | null = null;

openDeleteModal(id: string) {
  this.skillToDelete = id;
  this.confirmDeleteModal = true;
}

closeDeleteModal() {
  this.skillToDelete = null;
  this.confirmDeleteModal = false;
}

confirmDelete() {
  if (!this.skillToDelete) return;

  this.skillsService.deleteSkill(this.skillToDelete).subscribe({
    next: () => {
      this.skills = this.skills.filter(s => String((s as any)._id) !== String(this.skillToDelete));
      this.skills = [...this.skills];
      this.showStatus('🗑 Skill deleted.', 'success');
      this.closeDeleteModal();
    },
    error: () => {
      this.showStatus('Failed to delete skill.', 'error');
      this.closeDeleteModal();
    }
  });
}

  filter: 'All' | 'Frontend' | 'Backend' = 'All';

  setFilter(type: 'All' | 'Frontend' | 'Backend') {
    this.filter = type;
  }

  filteredSkills() {
    if (this.filter === 'All') return this.skills;
    return this.skills.filter(s => s.category === this.filter);
  }

  private showStatus(message: string, type: 'success' | 'error') {
    this.statusMessage = message;
    this.statusType = type;
    this.loading = false;
    setTimeout(() => (this.statusMessage = null), 3000);
  }
}
