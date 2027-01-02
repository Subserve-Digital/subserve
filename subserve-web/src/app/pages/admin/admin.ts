// admin.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { ServiceItem, ServiceStatus, VasService } from '../../services/vas-service';


@Component({
  selector: 'app-admin',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin implements OnInit {
  private vasService = inject(VasService);
  private auth = inject(AuthService);
  private router = inject(Router);

  services: ServiceItem[] = [];
  statusMessage = '';
  errorMessage = '';

  draft: ServiceItem = {
    category: '',
    pillarColor: '#61b390',
    title: '',
    description: '',
    price: '',
    route: '/contact',
    status: 'online' as ServiceStatus,
    visible: false,
    sortOrder: 0,
  };

  ngOnInit() {
    this.loadServices();
  }

  loadServices() {
    this.errorMessage = '';
    this.vasService.getAllAdminServices().subscribe({
      next: (data) => (this.services = data),
      error: (err) => (this.errorMessage = err?.error?.message || 'Failed to load admin services.'),
    });
  }

  createService() {
    this.statusMessage = '';
    this.vasService.createService({ ...this.draft, visible: false }).subscribe({
      next: (created) => {
        this.services.push(created);
        this.draft.title = '';
        this.draft.description = '';
        this.statusMessage = 'Created (hidden by default until toggled visible).';
      },
      error: (err) => (this.errorMessage = err?.error?.message || 'Create failed.'),
    });
  }

  saveSingle(item: ServiceItem) {
    if (!item.id) return;
    this.vasService.updateService(item.id, item).subscribe({
      next: () => (this.statusMessage = `Saved "${item.title}".`),
      error: (err) => (this.errorMessage = err?.error?.message || 'Save failed.'),
    });
  }

  saveAll() {
    this.vasService.updateAllServices(this.services).subscribe({
      next: (updated) => {
        this.services = updated;
        this.statusMessage = 'All services updated.';
      },
      error: (err) => (this.errorMessage = err?.error?.message || 'Bulk save failed.'),
    });
  }

  toggleVisibility(item: ServiceItem) {
    if (!item.id) return;
    const nextVisible = !item.visible;
    this.vasService.setVisibility(item.id, nextVisible).subscribe({
      next: (updated) => {
        item.visible = updated.visible;
        this.statusMessage = `${item.title} is now ${item.visible ? 'visible' : 'hidden'}.`;
      },
      error: (err) => (this.errorMessage = err?.error?.message || 'Visibility update failed.'),
    });
  }

  deleteService(item: ServiceItem) {
    if (!item.id) return;
    this.vasService.deleteService(item.id).subscribe({
      next: () => {
        this.services = this.services.filter(s => s.id !== item.id);
        this.statusMessage = `Deleted "${item.title}".`;
      },
      error: (err) => (this.errorMessage = err?.error?.message || 'Delete failed.'),
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}