import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification';


@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  template:`
   @if (notification.current(); as note) {
      <div class="fixed top-5 right-5 z-50 w-full max-w-sm rounded-xl shadow-2xl border p-4 flex items-start gap-3 transition-all"
           [ngClass]="{
             'bg-green-50 border-green-300 text-green-900': note.type === 'success',
             'bg-red-50 border-red-300 text-red-900': note.type === 'error',
             'bg-amber-50 border-amber-300 text-amber-900': note.type === 'warning',
             'bg-blue-50 border-blue-300 text-blue-900': note.type === 'info'
           }">
        <div class="flex-1 text-sm">
          <p class="font-bold">{{ note.title }}</p>
          <p class="mt-0.5 text-xs opacity-90">{{ note.message }}</p>
        </div>
        <button
          type="button"
          (click)="notification.clear()"
          class="text-xs font-bold opacity-60 hover:opacity-100 px-1">
          ✕
        </button>
      </div>
    } 
    `
})
export class Notification {
  readonly notification = inject(NotificationService);
}