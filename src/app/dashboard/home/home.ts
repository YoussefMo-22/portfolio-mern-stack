import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HomeService } from '../../core/services/home.service';
import { IHome, ISocial } from '../../models/home.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  homeData: IHome | null = null;
  homeForm!: FormGroup;
  showModal = false;

  // Status messages
  statusMessage: string | null = null;
  statusType: 'success' | 'error' | null = null;

  loading = false;

  resumeFileName: string | null = null;

  constructor(private fb: FormBuilder, private homeService: HomeService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.initForm();
    this.loadData();
  }

  initForm() {
    this.homeForm = this.fb.group({
      heroTitle: ['', Validators.required],
      heroSubtitle: [''],
      intro: [''],
      heroImage: [''],
      resume: [''],
      cta: this.fb.group({
        text: [''],
        link: ['']
      }),
      socials: this.fb.array([])
    });
  }

  get socials(): FormArray {
    return this.homeForm.get('socials') as FormArray;
  }

  loadData() {
    this.homeService.getHome().subscribe({
      next: (data: IHome) => {
        data.socials = data.socials ?? [];
        this.homeData = data;

        this.homeForm.patchValue({
          heroTitle: data.heroTitle,
          heroSubtitle: data.heroSubtitle,
          intro: data.intro,
          heroImage: data.heroImage,
          resume: ''
        });

        this.socials.clear();
        data.socials.forEach((s: ISocial) =>
          this.socials.push(
            this.fb.group({
              name: [s.name, Validators.required],
              url: [s.url, Validators.required]
            })
          )
        );

        this.cdr.detectChanges();
      },
      error: () => {
        this.showStatus('❌ Failed to load home data.', 'error');
      }
    });
  }

  addSocial() {
    this.socials.push(this.fb.group({ name: [''], url: [''] }));
  }

  removeSocial(index: number) {
    this.socials.removeAt(index);
  }

  openEditModal() {
    this.showModal = true;
  }

  closeEditModal() {
    this.showModal = false;
    this.resumeFileName = null;
  }

  onFileChange(event: any, field: string) {
    const file = event.target.files[0];
    if (file) {
      this.homeForm.patchValue({ [field]: file });
      if (field === 'resume') this.resumeFileName = file.name;
    }
  }

  onSubmit() {
    if (this.homeForm.invalid) {
      this.homeForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const formData = new FormData();
    Object.keys(this.homeForm.value).forEach((key) => {
      if (key !== 'socials' && key !== 'cta') {
        const value = this.homeForm.value[key];
        if (value) formData.append(key, value);
      }
    });

    if (this.homeForm.value.socials?.length) {
      formData.append('socials', JSON.stringify(this.homeForm.value.socials));
    }

    this.homeService.updateHome(formData).subscribe({
      next: () => {
        this.loadData();

        this.showStatus('✅ Home updated successfully!', 'success');
        this.closeEditModal();
        this.loading = false;
      },
      error: (err) => {
        this.showStatus(`❌ Failed to update home: ${err.error?.message || 'Server error'}`, 'error');
        this.loading = false;
      }
    });
  }

  private showStatus(message: string, type: 'success' | 'error') {
    this.statusMessage = message;
    this.statusType = type;
    setTimeout(() => (this.statusMessage = null), 4000);
  }
}
