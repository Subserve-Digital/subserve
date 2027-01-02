import { Injectable, signal } from '@angular/core';

export type NotificationType = 'success' | 'error' | 'info' | 'warning';

export interface NotificationMessage {
  type: NotificationType;
  title: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly current = signal<NotificationMessage | null>(null);
  private timer: ReturnType<typeof setTimeout> | null = null;

  show(type: NotificationType, title: string, message: string, durationMs = 5000) {
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.current.set({ type, title, message });

    if (durationMs > 0) {
      this.timer = setTimeout(() => this.clear(), durationMs);
    }
  }

  success(message: string, title = 'Success') {
    this.show('success', title, message);
  }

  error(message: string, title = 'Failed') {
    this.show('error', title, message, 7000);
  }

  clear() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.current.set(null);
  }
}