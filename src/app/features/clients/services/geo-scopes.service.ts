import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface GeoScope { id: number; name: string; }

@Injectable({ providedIn: 'root' })
export class GeoScopesService {
  private base = `${environment.apiUrl}/geo_scopes`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<GeoScope[]> { return this.http.get<GeoScope[]>(this.base); }
}
