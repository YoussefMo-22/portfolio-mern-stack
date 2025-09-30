import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AboutService } from '../../core/services/about.service';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { IAbout, IExperience, IEducation } from '../../models/about.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About implements OnInit {
  aboutData: IAbout | null = null;
  aboutForm!: FormGroup;
  showModal = false;
  statusMessage: string | null = null;
  statusType: 'success' | 'error' | null = null;

  constructor(private fb: FormBuilder, private aboutService: AboutService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.initForm();
    this.loadData();
  }

  initForm() {
    this.aboutForm = this.fb.group({
      bio: ['', Validators.required],
      highlights: this.fb.array([]),
      experience: this.fb.array([]),
      education: this.fb.array([])
    });
  }

  get highlights(): FormArray { return this.aboutForm.get('highlights') as FormArray; }
  get experience(): FormArray { return this.aboutForm.get('experience') as FormArray; }
  get education(): FormArray { return this.aboutForm.get('education') as FormArray; }

  loadData() {
    this.aboutService.getAbout().subscribe(data => {
      this.aboutData = data;
      this.aboutForm.patchValue({ bio: data.bio });
      this.highlights.clear(); (data.highlights ?? []).forEach(h => this.highlights.push(this.fb.control(h, Validators.required)));
      this.experience.clear(); (data.experience ?? []).forEach((e: IExperience) => this.experience.push(this.fb.group({ ...e })));
      this.education.clear(); (data.education ?? []).forEach((e: IEducation) => this.education.push(this.fb.group({ ...e })));
      this.cdr.detectChanges();
    });
  }

  onSubmit() {
    this.aboutService.updateAbout(this.aboutForm.value).subscribe({
      next: (updated) => {
        this.aboutData = updated;
        this.showStatus('About updated', 'success');
        this.loadData();
        this.closeEditModal();
      },
      error: () => this.showStatus('Failed to update About', 'error')
    });
  }

  openEditModal() { this.showModal = true; }
  closeEditModal() { this.showModal = false; }

  private showStatus(message: string, type: 'success' | 'error') {
    this.statusMessage = message;
    this.statusType = type;
    setTimeout(() => this.statusMessage = null, 3000);
  }

  // Highlights
  addHighlight() {
    this.highlights.push(this.fb.control('', Validators.required));
  }
  removeHighlight(index: number) {
    this.highlights.removeAt(index);
  }

  // Experience
  addExperience() {
    this.experience.push(
      this.fb.group({
        title: [''],
        company: [''],
        from: [''],
        to: [''],
        description: ['']
      })
    );
  }
  removeExperience(index: number) {
    this.experience.removeAt(index);
  }

  // Education
  addEducation() {
    this.education.push(
      this.fb.group({
        degree: [''],
        institution: [''],
        from: [''],
        to: ['']
      })
    );
  }
  removeEducation(index: number) {
    this.education.removeAt(index);
  }

}
