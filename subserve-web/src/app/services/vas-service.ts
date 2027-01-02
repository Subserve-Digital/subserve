import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';

export type ServiceStatus = 'online' | 'in_store' | 'coming_soon';

export interface ServiceItem {
  id?: string;
  category: string;
  pillarColor: string;
  title: string;
  description: string;
  price: string;
  route: string;
  status: ServiceStatus;
  visible: boolean;
  sortOrder?: number;
}

@Injectable({ providedIn: 'root' })
export class VasService {
  private http = inject(HttpClient);
  private readonly publicUrl = `${environment.apiBaseUrl}/api/v1/services`;
  private readonly adminUrl = `${environment.apiBaseUrl}/admin/services`;

  getPublicServices() {
    return this.http.get<ServiceItem[]>(this.publicUrl);
  }

  // Admin endpoints (requires Authorization: Bearer <token> via your HTTP interceptor)
  getAllAdminServices() {
    return this.http.get<ServiceItem[]>(this.adminUrl);
  }

  createService(item: ServiceItem) {
    return this.http.post<ServiceItem>(this.adminUrl, item);
  }

  updateService(id: string, item: ServiceItem) {
    return this.http.put<ServiceItem>(`${this.adminUrl}/${id}`, item);
  }

  updateAllServices(items: ServiceItem[]) {
    return this.http.put<ServiceItem[]>(`${this.adminUrl}/bulk`, items);
  }

  setVisibility(id: string, visible: boolean) {
    const params = new HttpParams().set('visible', String(visible));
    return this.http.patch<ServiceItem>(`${this.adminUrl}/${id}/visibility`, null, { params });
  }

  deleteService(id: string) {
    return this.http.delete<void>(`${this.adminUrl}/${id}`);
  }
}