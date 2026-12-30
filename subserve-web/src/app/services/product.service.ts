import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductModel } from '../interfaces/product.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly api = `${environment.apiBaseUrl}/api/products`;

  products: ProductModel[] = [];

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get<ProductModel[]>(this.api);
  }

  getProduct(id: string | null) {
    if (!id) return;
    return this.http.get<ProductModel>(`${this.api}/${id}`);
  }
}