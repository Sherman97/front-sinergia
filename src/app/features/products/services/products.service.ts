// src/app/features/products/services/products.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Product } from '../models/product.model';
11
export interface Page<T> { data: T[]; total: number; }

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private base = `${environment.apiUrl}/products`;
  constructor(private http: HttpClient) {}

  getAll(params?: { page?: number; per_page?: number; search?: string }): Observable<Page<Product>> {
    return this.http.get<any>(this.base, { params: params as any }).pipe(
      map(res => {
        const data: Product[] = Array.isArray(res) ? res : (res.data ?? []);
        const total: number    = Array.isArray(res) ? data.length : (res.total ?? data.length);
        return { data, total };
      })
    );
  }

  // Para dropdowns / combos
  getAllList(): Observable<Product[]> {
    return this.getAll({ per_page: 1000 }).pipe(map(p => p.data));
  }

  getById(id: number)        { return this.http.get<Product>(`${this.base}/${id}`); }
  create(payload: Partial<Product>) { return this.http.post<Product>(this.base, payload); }
  update(id: number, payload: Partial<Product>) { return this.http.put<Product>(`${this.base}/${id}`, payload); }
  remove(id: number)         { return this.http.delete<void>(`${this.base}/${id}`); }
}
