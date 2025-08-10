import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface ProductType {
  id: number;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class ProductTypesService {
  private base = `${environment.apiUrl}/product_types`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<ProductType[]> {
    return this.http.get<ProductType[]>(this.base);
  }
}
