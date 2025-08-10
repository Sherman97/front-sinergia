export interface Client {
  id?: number;
  name: string;
  email: string;
  phone?: string;
  address: string;
  client_type_id: number; // FK
  geo_scope_id: number;   // FK
}
