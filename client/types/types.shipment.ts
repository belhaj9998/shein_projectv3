export type shipmentStatus =
  | "UNDER_REVIEW"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED_FROM_ORIGIN"
  | "IN_UAE"
  | "TO_LIBYA"
  | "IN_LIBYA"
  | "IN_TRIPOLI"
  | "CUSTOMS_CLEARANCE"
  | "CUSTOMS_CLEARED"
  | "AT_WAREHOUSE"
  | "WITH_COURIER"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED";

export interface Shipment {
  id: number;
  trackingCode?: string;
  customerPhone: string;
  address: string;
  customerName: string;
  weight?: number;
  orderPrice?: number;
  shippingCost?: number;
  status: shipmentStatus;
}

export interface ShipmentState {
  shipments: Shipment[];
  isLoading: boolean;
  error: string | null;
  selectedShipment: Shipment | null;
}

export interface CreateShipmentDto {
  trackingCode: string;
  customerPhone: string;
  address: string;
  customerName: string;
  weight?: number;
  orderPrice?: number;
  shippingCost?: number;
  status: shipmentStatus;
  
}

export interface UpdateShipmentDto {
  trackingCode?: string;
  customerPhone?: string;
  address?: string;
  customerName?: string;
  weight?: number;
  orderPrice?: number;
  shippingCost?: number;
  status?: shipmentStatus;
}
