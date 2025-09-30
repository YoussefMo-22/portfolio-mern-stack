import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ContactService } from '../../core/services/contact.service';
import { IMessage } from '../../models/message.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact implements OnInit {
  messages: IMessage[] = [];
  isLoading = true;
  statusMessage: string | null = null;
  statusType: 'success' | 'error' | null = null;

  showDeleteModal = false;
  messageToDelete: IMessage | null = null;

  constructor(private contactService: ContactService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.fetchMessages();
  }

  fetchMessages() {
    this.isLoading = true;
    this.contactService.getMessages().subscribe({
      next: (data) => {
        this.messages = data.reverse();
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.showStatus('❌ Failed to fetch messages', 'error');
        this.isLoading = false;
      }
    });
  }

  confirmDelete(message: IMessage) {
    this.messageToDelete = message;
    this.showDeleteModal = true;
  }

  deleteMessage() {
    if (!this.messageToDelete) return;
    this.contactService.deleteMessage(this.messageToDelete._id!).subscribe(() => {
      this.fetchMessages();
      this.showStatus(' Message deleted', 'success');
      this.cancelDelete();
    });
  }

  cancelDelete() {
    this.messageToDelete = null;
    this.showDeleteModal = false;
  }

  private showStatus(message: string, type: 'success' | 'error') {
    this.statusMessage = message;
    this.statusType = type;
    setTimeout(() => this.statusMessage = null, 3000);
  }
}
