import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { DeliveryLocation } from '../models/delivery-location.model';
import { environment } from 'src/environments/environment';


export interface Page<T> { data: T[]; total: number; }

@Injectable({ providedIn: 'root' })
export class DeliveryLocationsService {

  private base = `${environment.apiUrl}/delivery_locations`;

  constructor(private http: HttpClient) {}


  getAll(params?: { page?: number; per_page?: number }) {
  return this.http.get<any>(this.base, { params }).pipe(
    map(res => {
      const data: DeliveryLocation[] = Array.isArray(res) ? res : (res.data ?? []);
      const total = Array.isArray(res) ? data.length : (res.total ?? data.length);
      return { data, total } as Page<DeliveryLocation>;
    })
  );
}

  getAllList() {
    return this.getAll({ per_page: 1000 }).pipe(map(p => p.data));
  }

  getById(id: number): Observable<DeliveryLocation> {
    return this.http.get<DeliveryLocation>(`${this.base}/${id}`);
  }
  create(payload: Partial<DeliveryLocation>): Observable<DeliveryLocation> {
    return this.http.post<DeliveryLocation>(this.base, payload);
  }
  update(
    id: number,
    payload: Partial<DeliveryLocation>
  ): Observable<DeliveryLocation> {
    return this.http.put<DeliveryLocation>(`${this.base}/${id}`, payload);
  }
  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
