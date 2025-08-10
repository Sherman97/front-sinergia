import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Client } from '../models/client.model';

export interface Page<T> {
  data: T[];
  total: number;
}

@Injectable({ providedIn: 'root' })
export class ClientsService {
  private base = `${environment.apiUrl}/clients`;

  constructor(private http: HttpClient) {}

  getAll(params?: { page?: number; per_page?: number; search?: string }): Observable<Page<Client>> {
    return this.http.get<any>(this.base, { params: params as any }).pipe(
      map(res => {
        const data: Client[] = Array.isArray(res) ? res : (res.data ?? []);
        const total: number   = Array.isArray(res) ? data.length : (res.total ?? data.length);
        return { data, total };
      })
    );
  }

  getAllList(): Observable<Client[]> {
    return this.getAll({ per_page: 1000 }).pipe(map(p => p.data));
  }

  getById(id: number): Observable<Client> {
    return this.http.get<Client>(`${this.base}/${id}`);
  }

  create(payload: Partial<Client>): Observable<Client> {
    return this.http.post<Client>(this.base, payload);
  }

  update(id: number, payload: Partial<Client>): Observable<Client> {
    return this.http.put<Client>(`${this.base}/${id}`, payload);
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
