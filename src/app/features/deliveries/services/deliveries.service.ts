import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Delivery } from '../models/delivery.model';
import { environment } from 'src/environments/environment';

export interface Page<T> { data: T[]; total: number; }

@Injectable({ providedIn: 'root' })
export class DeliveriesService {
  private base = `${environment.apiUrl}/deliveries`;
  constructor(private http: HttpClient) {}

  getAll(params?: { page?: number; per_page?: number }): Observable<Page<Delivery>> {
    return this.http.get<any>(this.base, { params: params as any }).pipe(
      map(res => {
        const data: Delivery[] = Array.isArray(res) ? res : (res.data ?? []);
        const total = Array.isArray(res) ? data.length : (res.total ?? data.length);
        return { data, total };
      })
    );
  }

  getAllList() { return this.getAll({ per_page: 1000 }).pipe(map(p => p.data)); }

  getById(id: number): Observable<Delivery> { return this.http.get<Delivery>(`${this.base}/${id}`); }
  create(payload: Partial<Delivery>): Observable<Delivery> { return this.http.post<Delivery>(this.base, payload); }
  update(id: number, payload: Partial<Delivery>): Observable<Delivery> { return this.http.put<Delivery>(`${this.base}/${id}`, payload); }
  remove(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/${id}`); }
}
