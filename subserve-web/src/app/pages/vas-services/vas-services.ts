import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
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

const SERVICES_CACHE_KEY = 'subserve_services_cache_v1';

@Component({
  selector: 'app-vas-services',
  imports: [RouterLink],
  templateUrl: './vas-services.html',
  styleUrl: './vas-services.scss',
})
export class VasServices implements OnInit {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  services: ServiceItem[] = [];
  loadError = false;

  ngOnInit(): void {
    const isBrowser = isPlatformBrowser(this.platformId);

    // 1. Hydrate immediately from sessionStorage so refresh never flashes blank
    if (isBrowser) {
      const cached = this.readCache();
      if (cached.length > 0) {
        this.services = cached;
      }
    }

    // 2. Refresh from /data/services.json and update cache
    this.http.get<ServiceItem[]>('/data/services.json').subscribe({
      next: (data) => {
        const list = Array.isArray(data) ? data : [];
        this.services = list;
        this.loadError = false;
        if (isBrowser && list.length > 0) {
          sessionStorage.setItem(SERVICES_CACHE_KEY, JSON.stringify(list));
        }
      },
      error: (err) => {
        console.error('Failed to load services:', err);
        // Only show the error banner if we have nothing cached to render
        this.loadError = this.services.length === 0;
      },
    });
  }

  private readCache(): ServiceItem[] {
    try {
      const raw = sessionStorage.getItem(SERVICES_CACHE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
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