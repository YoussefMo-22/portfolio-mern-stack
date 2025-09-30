import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ContactService } from '../../core/services/contact.service';
import { IMessage } from '../../models/message.model';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  contactForm: FormGroup;
  isLoading = false;

  constructor(private fb: FormBuilder, private contactService: ContactService) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', Validators.required],
      read: [false]
    });
  }

  onSubmit() {
    if (!this.contactForm.valid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const message: IMessage = this.contactForm.value;

    this.contactService.sendMessage(message).subscribe({
      next: (res) => {
        alert('Message Sent Successfully!');
        this.contactForm.reset({ read: false });
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error sending message:', err);
        alert('Failed to send message. Try again.');
        this.isLoading = false;
      }
    });
  }
}
