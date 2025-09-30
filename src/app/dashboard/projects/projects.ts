import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProjectsService } from '../../core/services/projects.service';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { IProject } from '../../models/project.model';
import { catchError, of } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class Projects implements OnInit {
  projects: IProject[] = [];
  projectForm!: FormGroup;
  editingProject: IProject | null = null;
  loading = false;
  showModal = false;
  previewImage: string | ArrayBuffer | null = null;
  deleteConfirmModal = false;
  projectToDelete: IProject | null = null;
  statusMessage: string | null = null;
  statusType: 'success' | 'error' | null = null;

  constructor(private service: ProjectsService, private fb: FormBuilder, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.initForm();
    this.loadProjects();
  }

  initForm() {
    this.projectForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      technologies: this.fb.array([]),
      repoUrl: [''],
      liveUrl: [''],
      image: ['']
    });
  }

  get technologies(): FormArray {
    return this.projectForm.get('technologies') as FormArray;
  }

  loadProjects() {
    this.loading = true;
    this.service.getAll().pipe(catchError(err => {
      this.showStatus(' Failed to load projects', 'error');
      this.loading = false;
      return of([]);
    })).subscribe(res => {
      this.projects = res.map(p => ({
        ...p,
        technologies: Array.isArray(p.technologies) ? p.technologies : JSON.parse(p.technologies || '[]'),
        image: p.image && p.image !== 'null' ? p.image : ''
      }));
      this.loading = false;
      this.cdr.detectChanges();
    });
  }

  openModal(project?: IProject) {
    this.showModal = true;
    this.previewImage = null;
    this.technologies.clear();

    if (project) {
      this.editingProject = project;
      this.projectForm.patchValue({ ...project, image: '' });
      this.previewImage = project.image ? `http://localhost:3000${project.image}` : null;
      project.technologies.forEach(t => this.technologies.push(this.fb.control(t)));
    } else {
      this.editingProject = null;
      this.projectForm.reset();
    }
  }

  closeModal() {
    this.showModal = false;
    this.projectForm.reset();
    this.previewImage = null;
    this.editingProject = null;
    this.technologies.clear();
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.projectForm.patchValue({ image: file });
      const reader = new FileReader();
      reader.onload = () => this.previewImage = reader.result;
      reader.readAsDataURL(file);
    }
  }

  submitForm() {
    if (this.projectForm.invalid) return;
    const value = this.projectForm.value;
    const formData = new FormData();
    Object.keys(value).forEach(key => {
      if (key === 'technologies') formData.append(key, JSON.stringify(value.technologies));
      else if (key === 'image' && value.image instanceof File) formData.append('image', value.image);
      else formData.append(key, value[key] || '');
    });

    const request$ = this.editingProject
      ? this.service.update(this.editingProject._id!, formData)
      : this.service.create(formData);

    request$.pipe(catchError(err => {
      this.showStatus(' Failed to save project', 'error');
      return of(null);
    })).subscribe(res => {
      if (res) {
        this.loadProjects();
        this.closeModal();
        this.showStatus(this.editingProject ? '✅ Project updated' : '✅ Project added', 'success');
      }
    });
  }

  confirmDelete(project: IProject) {
    this.projectToDelete = project;
    this.deleteConfirmModal = true;
  }

  deleteProject() {
    if (!this.projectToDelete) return;
    this.service.delete(this.projectToDelete._id!).subscribe(() => {
      this.loadProjects();
      this.deleteConfirmModal = false;
      this.showStatus(' Project deleted', 'success');
    });
  }

  addTechnology(tech: string) { if (tech.trim() && !this.technologies.value.includes(tech)) this.technologies.push(this.fb.control(tech)); }
  removeTechnology(index: number) { this.technologies.removeAt(index); }

  private showStatus(message: string, type: 'success' | 'error') {
    this.statusMessage = message;
    this.statusType = type;
    setTimeout(() => this.statusMessage = null, 3000);
  }

    getValidUrl(url: string) {
    if (!url) return '';
    return url.startsWith('http') ? url : `https://${url}`;
  }

  cancelDelete() {
    this.deleteConfirmModal = false;
    this.projectToDelete = null;
  }
}
