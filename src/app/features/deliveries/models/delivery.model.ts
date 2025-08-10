export interface Delivery {
  id: number;
  clientId: number;
  deliveryLocationId: number;
  productId: number;
  qty: number;
  status: string;
  scheduledAt: string;
}
