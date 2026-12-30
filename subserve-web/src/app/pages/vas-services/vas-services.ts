import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

export type ServiceStatus = 'online' | 'in_store' | 'coming_soon';

export interface ServiceItem {
  id: string;
  category: string;
  pillarColor: string;
  title: string;
  description: string;
  price: string;
  route: string;
  status: ServiceStatus;
}

@Component({
  selector: 'app-vas-services',
  imports: [RouterLink],
  templateUrl: './vas-services.html',
  styleUrl: './vas-services.scss',
})
export class VasServices implements OnInit {
  private http = inject(HttpClient);
  services: ServiceItem[] = [];
  loadError = false;

  ngOnInit(): void {
    // Uses relative path so it works on both localhost and GitHub Pages subpaths
    this.http.get<ServiceItem[]>('./data/services.json').subscribe({
      next: (data) => {
        this.services = Array.isArray(data) ? data : [];
        this.loadError = false;
      },
      error: (err) => {
        console.error('Failed to load services:', err);
        this.loadError = true;
      },
    });
  }

  isAvailableInStore(status: ServiceStatus): boolean {
    return status === 'online' || status === 'in_store';
  }

  getStatusLabel(status: ServiceStatus): string {
    switch (status) {
      case 'online':
        return 'Online & In-Store';
      case 'in_store':
        return 'In-Store Only';
      case 'coming_soon':
        return 'Coming Soon';
    }
  }

  getStatusClasses(status: ServiceStatus): string {
    switch (status) {
      case 'online':
        return 'bg-emerald-100 text-emerald-800';
      case 'in_store':
        return 'bg-amber-100 text-amber-800';
      case 'coming_soon':
        return 'bg-gray-100 text-gray-600';
    }
  }
}