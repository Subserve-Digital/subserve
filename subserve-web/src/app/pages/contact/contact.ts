import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { finalize, timeout } from 'rxjs';
import { ContactRequest, ContactService } from '../../services/contact';
import { NotificationService } from '../../services/notification';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly contactService = inject(ContactService);
  private readonly notification = inject(NotificationService);

  formData: ContactRequest = {
    fullName: '',
    contactInfo: '',
    serviceCategory: 'Public Helpdesk (SARS, Home Affairs, PSIRA, SASSA)',
    message: ''
  };

  readonly isSubmitting = signal(false);

  onSubmit() {
    if (this.isSubmitting()) return;
    this.isSubmitting.set(true);

    this.contactService.sendInquiry(this.formData).pipe(
      timeout(30000),
      finalize(() => this.isSubmitting.set(false))
    ).subscribe({
      next: () => {
        this.notification.success(
          'Thank you! Your message has been sent to Subserve.',
          'Message Sent'
        );
        this.formData = {
          fullName: '',
          contactInfo: '',
          serviceCategory: 'Public Helpdesk (SARS, Home Affairs, PSIRA, SASSA)',
          message: ''
        };
      },
      error: (err) => {
        console.error('Contact form submission error:', err);
        const backendMsg = this.extractErrorMessage(err);

        if (backendMsg) {
          this.notification.error(backendMsg, 'Service Unavailable');
        } else if (err?.name === 'TimeoutError') {
          this.notification.error(
            'The request timed out. Please try again or reach us on WhatsApp.',
            'Request Timed Out'
          );
        } else {
          this.notification.error(
            'Failed to send message. Please try again or WhatsApp us.',
            'Submission Failed'
          );
        }
      }
    });
  }

  private extractErrorMessage(err: any): string | null {
    const raw = err?.error;
    if (!raw) return null;
    if (typeof raw === 'string') {
      try {
        const parsed = JSON.parse(raw);
        return parsed?.message ?? null;
      } catch {
        return raw;
      }
    }
    return raw?.message ?? null;
  }
}