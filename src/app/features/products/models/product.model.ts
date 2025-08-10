export interface Product {
  id?: number;
  name: string;
  description: string;
  product_type_id: number;
  transport_type_ids: number[];
}
