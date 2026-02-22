import {
  Shipment,
  UpdateShipmentDto,
  CreateShipmentDto,
} from "@/types/types.shipment";
const API_URL =
  `${process.env.NEXT_PUBLIC_API_URL}/shipments` ||
  "http://localhost:8000/shipments";

export const shipmentApi = {
  async getAllShipments(): Promise<Shipment[]> {
    const response = await fetch(API_URL, {
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error("فشل في جلب الشحنات");
    }
    return response.json();
  },

  async getShipmentsByPhone(phone: string): Promise<Shipment[]> {
    const response = await fetch(`${API_URL}/${phone}`);
    if (!response.ok) {
      throw new Error("فشل في جلب الشحنات");
    }
    return response.json();
  },

  async createShipment(data: CreateShipmentDto): Promise<Shipment> {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error("فشل في إنشاء الشحنة");
    }

    // ✅ طريقة البشمهندس (استخراج البيانات النظيفة)
    const result = await response.json();
    return result.newShipment || result;
  },

  
  async updateShipment(id: number, data: UpdateShipmentDto): Promise<Shipment> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error("فشل في تعديل الشحنة");
    }
    return response.json();
  },

  async deleteShipment(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("فشل في حذف الشحنة");
    }
  },
};
