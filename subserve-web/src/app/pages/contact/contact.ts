import { Component, ChangeDetectorRef, inject } from '@angular/core';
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
  private readonly cdr = inject(ChangeDetectorRef);

  formData: ContactRequest = {
    fullName: '',
    contactInfo: '',
    serviceCategory: 'Public Helpdesk (SARS, Home Affairs, PSIRA, SASSA)',
    message: ''
  };

  isSubmitting = false;

  onSubmit() {
    if (this.isSubmitting) return;
    this.isSubmitting = true;

    this.contactService.sendInquiry(this.formData).pipe(
      timeout(30000),
      finalize(() => {
        this.isSubmitting = false;
        this.cdr.detectChanges(); // Forces button to immediately switch back from "Sending..."
      })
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
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Contact form submission error:', err);
        if (err.name === 'TimeoutError') {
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
        this.cdr.detectChanges();
      }
      
    });
    
  }
}