import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface TransportType {
  id: number;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class TransportTypesService {
  private base = `${environment.apiUrl}/transport_types`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<TransportType[]> {
    return this.http.get<TransportType[]>(this.base);
  }
}
