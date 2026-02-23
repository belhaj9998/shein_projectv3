export type ShipmentStatus =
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
// مصفوفة تحتوي على كل الحالات التي عرفتها في الـ Type
export const SHIPMENT_STATUS_OPTIONS: ShipmentStatus[] = [
  "UNDER_REVIEW",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED_FROM_ORIGIN",
  "IN_UAE",
  "TO_LIBYA",
  "IN_LIBYA",
  "IN_TRIPOLI",
  "CUSTOMS_CLEARANCE",
  "CUSTOMS_CLEARED",
  "AT_WAREHOUSE",
  "WITH_COURIER",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];
export interface Shipment {
  id: number;
  trackingCode?: string;
  customerPhone: string;
  address: string;
  customerName: string;
  itemsCount?: number;
  weight?: number;
  orderPrice?: number;
  shippingCost?: number;
  status: ShipmentStatus;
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
  itemsCount?: number;
  exist: boolean;
  status: ShipmentStatus;
}

export interface UpdateShipmentDto {
  trackingCode?: string;
  customerPhone?: string;
  address?: string;
  customerName?: string;
  weight?: number;
  orderPrice?: number;
  shippingCost?: number;
  itemsCount?: number;
  exist?: boolean;
  status?: ShipmentStatus;
}
