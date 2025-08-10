import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface ClientType { id: number; name: string; }

@Injectable({ providedIn: 'root' })
export class ClientTypesService {
  private base = `${environment.apiUrl}/client_type`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<ClientType[]> { return this.http.get<ClientType[]>(this.base); }
}
