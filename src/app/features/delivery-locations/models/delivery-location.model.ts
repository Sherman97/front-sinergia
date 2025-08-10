export interface DeliveryLocation {
  id?: number;
  name: string;
  location: string;
  geo_scope_id: number;
  transport_type_id: number;
  capacity: number;
}
