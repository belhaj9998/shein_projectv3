"use client";

import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { Package, User, MapPin, DollarSign, Truck, Hash } from "lucide-react";
import {
  ShipmentStatus,
  Shipment,
  SHIPMENT_STATUS_OPTIONS,
} from "@/types/types.shipment";
import {
  fetchAllShipments,
  updateShipment,
  deleteShipment,
  createShipment,
  clearError,
} from "@/lib/store/slices/shipmentSlice";
import Link from "next/link";

export default function ShipmentsTable() {
  const dispatch = useAppDispatch();
  const { shipments, isLoading, error } = useAppSelector(
    (state) => state.shipment,
  );

  // States
  const [newCustomerName, setNewCustomerName] = useState("");
  const [newCustomerPhone, setNewCustomerPhone] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [newWeight, setNewWeight] = useState<number | "">("");
  const [newOrderPrice, setNewOrderPrice] = useState<number | "">("");
  const [newTrackingCode, setNewTrackingCode] = useState("");
  const [newShippingCost, setNewShippingCost] = useState<number | "">("");
  const [newStatus, setNewStatus] = useState<ShipmentStatus>("UNDER_REVIEW");
  const [searchPhone, setSearchPhone] = useState("");

  const [editCustomerName, setEditCustomerName] = useState("");
  const [editCustomerPhone, setEditCustomerPhone] = useState("");
  const [editAddress, setEditAddress] = useState("");
  const [editWeight, setEditWeight] = useState<number | "">("");
  const [editOrderPrice, setEditOrderPrice] = useState<number | "">("");
  const [editTrackingCode, setEditTrackingCode] = useState("");
  const [editShippingCost, setEditShippingCost] = useState<number | "">("");
  const [editStatus, setEditStatus] = useState<ShipmentStatus>();
  const [editingShipmentId, setEditingShipmentId] = useState<number | null>(
    null,
  );
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    dispatch(fetchAllShipments());
  }, [dispatch]);

  const getStatusBadge = (status: ShipmentStatus) => {
    const config: Record<string, { label: string; classes: string }> = {
      UNDER_REVIEW: {
        label: "قيد المراجعة",
        classes: "bg-chart-4/15 text-chart-4 border-chart-4/20",
      },
      CONFIRMED: {
        label: "تم التأكيد",
        classes: "bg-chart-4/15 text-chart-4 border-chart-4/20",
      },
      PROCESSING: {
        label: "تجهيز شي إن",
        classes: "bg-chart-4/20 text-chart-4 border-chart-4/30",
      },
      SHIPPED_FROM_ORIGIN: {
        label: "غادرت المصدر",
        classes: "bg-chart-1/15 text-chart-1 border-chart-1/20",
      },
      IN_UAE: {
        label: "وصلت الإمارات",
        classes: "bg-chart-1/20 text-chart-1 border-chart-1/30",
      },
      TO_LIBYA: {
        label: "في الطريق لليبيا",
        classes: "bg-chart-1/20 text-chart-1 border-chart-1/30",
      },
      IN_LIBYA: {
        label: "وصلت ليبيا",
        classes: "bg-primary/10 text-primary border-primary/20",
      },
      IN_TRIPOLI: {
        label: "وصلت طرابلس",
        classes: "bg-primary/15 text-primary border-primary/30",
      },
      CUSTOMS_CLEARANCE: {
        label: "تخليص جمركي",
        classes: "bg-destructive/15 text-destructive border-destructive/20",
      },
      CUSTOMS_CLEARED: {
        label: "تم التخليص",
        classes: "bg-chart-2/15 text-chart-2 border-chart-2/20",
      },
      AT_WAREHOUSE: {
        label: "في المخزن",
        classes: "bg-chart-3/15 text-chart-3 border-chart-3/20",
      },
      WITH_COURIER: {
        label: "مع المندوب",
        classes: "bg-chart-5/15 text-chart-5 border-chart-5/20",
      },
      OUT_FOR_DELIVERY: {
        label: "جاري التوصيل",
        classes: "bg-chart-5/20 text-chart-5 border-chart-5/30",
      },
      DELIVERED: {
        label: "تم التسليم",
        classes: "bg-primary text-primary-foreground border-primary",
      },
    };
    return (
      config[status] || {
        label: status,
        classes: "bg-muted text-muted-foreground border-border",
      }
    );
  };

  const handleCreateShipment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !newCustomerName ||
      !newCustomerPhone ||
      !newAddress ||
      !newTrackingCode ||
      !newOrderPrice
    ) {
      alert(
        "يرجى ملء جميع الحقول المطلوبة",
      );
      return;
    }

    try {
      await dispatch(
        createShipment({
          customerName: newCustomerName,
          customerPhone: newCustomerPhone,
          address: newAddress,
          weight: newWeight ? Number(newWeight) : undefined,
          orderPrice: Number(newOrderPrice),
          trackingCode: newTrackingCode,
          shippingCost: newShippingCost ? Number(newShippingCost) : undefined,
          status: newStatus,
        }),
      ).unwrap();

      setNewCustomerName("");
      setNewCustomerPhone("");
      setNewAddress("");
      setNewWeight("");
      setNewOrderPrice("");
      setNewTrackingCode("");
      setNewShippingCost("");
      setNewStatus("UNDER_REVIEW");

      alert("تم إنشاء الشحنة بنجاح!");
    } catch (error: any) {
      alert("فشل في إنشاء الشحنة: " + error);
    }
  };

  const startEditing = (shipment: Shipment) => {
    setEditingShipmentId(shipment.id);
    setEditCustomerName(shipment.customerName || "");
    setEditCustomerPhone(shipment.customerPhone || "");
    setEditAddress(shipment.address || "");
    setEditOrderPrice(shipment.orderPrice || "");
    setEditShippingCost(shipment.shippingCost || "");
    setEditTrackingCode(shipment.trackingCode || "");
    setEditWeight(shipment.weight || "");
    setEditStatus(shipment.status);
  };

  const cancelEdit = () => {
    setEditingShipmentId(null);
    setEditStatus(undefined);
  };

  const handleUpdateShipment = async (id: number) => {
    if (!id || !editStatus) return;

    try {
      await dispatch(
        updateShipment({
          id,
          data: {
            customerName: editCustomerName,
            customerPhone: editCustomerPhone,
            address: editAddress,
            orderPrice: Number(editOrderPrice),
            shippingCost: Number(editShippingCost),
            trackingCode: editTrackingCode,
            weight: Number(editWeight),
            status: editStatus,
          },
        }),
      ).unwrap();

      setEditingShipmentId(null);
      setEditStatus(undefined);
      alert("تم تحديث الشحنة بنجاح ✅");
    } catch (error: any) {
      alert(`فشل التحديث: ${error?.message || "حدث خطأ غير متوقع"}`);
    }
  };

  const handleDeleteShipment = async (id: number) => {
    if (!confirm("هل أنت متأكد أنك تريد حذف هذه الشحنة نهائياً؟")) return;
    try {
      await dispatch(deleteShipment(id)).unwrap();
    } catch (error: any) {
      alert("" + error);
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-[calc(100vh-64px)] p-4 md:p-6 bg-background text-foreground"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center bg-card border border-border p-5 rounded-xl shadow-sm">
          <h1 className="text-2xl font-bold flex items-center gap-3 text-foreground">
            <Package className="w-7 h-7 text-primary" />
            إدارة الشحنات
          </h1>
          <Link
            href="/"
            className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border font-medium transition-colors text-sm"
          >
            ← الرجوع
          </Link>
        </div>

        {/* نموذج إضافة شحنة */}
        <form
          onSubmit={handleCreateShipment}
          className="p-6 md:p-8 bg-card border border-border rounded-xl shadow-sm space-y-8"
        >
          <div className="border-b border-border pb-4">
            <h2 className="text-xl font-bold text-foreground">
              إضافة شحنة جديدة
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              أدخل بيانات العميل وتفاصيل الطلب لإنشاء بوليصة تتبع جديدة.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* قسم بيانات العميل */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-primary flex items-center gap-2 border-b border-border/50 pb-2">
                <User className="w-4 h-4" /> بيانات العميل
              </h3>
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">
                  اسم العميل <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={newCustomerName}
                  onChange={(e) => setNewCustomerName(e.target.value)}
                  placeholder="مثال: أحمد محمد"
                  className="w-full p-2.5 bg-background border border-input rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">
                  رقم الهاتف <span className="text-destructive">*</span>
                </label>
                <input
                  type="tel"
                  value={newCustomerPhone}
                  onChange={(e) => setNewCustomerPhone(e.target.value)}
                  placeholder="09X XXX XXXX"
                  className="w-full p-2.5 bg-background border border-input rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none text-right"
                  dir="ltr"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">
                  عنوان المستلم <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  placeholder="المدينة، المنطقة، الشارع"
                  className="w-full p-2.5 bg-background border border-input rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                  required
                />
              </div>
            </div>

            {/* قسم تفاصيل الطلب */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-primary flex items-center gap-2 border-b border-border/50 pb-2">
                <DollarSign className="w-4 h-4" /> التفاصيل المالية
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">
                    سعر الطلب <span className="text-destructive">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={newOrderPrice}
                      onChange={(e) =>
                        setNewOrderPrice(
                          e.target.value ? Number(e.target.value) : "",
                        )
                      }
                      placeholder="0.00"
                      className="w-full p-2.5 pl-10 bg-background border border-input rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                      required
                    />
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                      د.ل
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">
                    تكلفة الشحن
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={newShippingCost}
                      onChange={(e) =>
                        setNewShippingCost(
                          e.target.value ? Number(e.target.value) : "",
                        )
                      }
                      placeholder="0.00"
                      className="w-full p-2.5 pl-10 bg-background border border-input rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                    />
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                      د.ل
                    </span>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">
                  الوزن التقريبي
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.01"
                    value={newWeight}
                    onChange={(e) =>
                      setNewWeight(e.target.value ? Number(e.target.value) : "")
                    }
                    placeholder="0.0"
                    className="w-full p-2.5 pl-8 bg-background border border-input rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                  />
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                    Kg
                  </span>
                </div>
              </div>
            </div>

            {/* قسم التتبع والحالة */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-primary flex items-center gap-2 border-b border-border/50 pb-2">
                <Hash className="w-4 h-4" /> بيانات التتبع
              </h3>
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">
                  رمز التتبع الخاص بـ Shein{" "}
                  <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={newTrackingCode}
                  onChange={(e) => setNewTrackingCode(e.target.value)}
                  placeholder="GSH..."
                  className="w-full p-2.5 bg-background border border-input rounded-lg text-sm font-mono focus:ring-2 focus:ring-primary outline-none text-right"
                  dir="ltr"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">
                  الحالة الأولية للشحنة
                </label>
                <select
                  value={newStatus}
                  onChange={(e) =>
                    setNewStatus(e.target.value as ShipmentStatus)
                  }
                  className="w-full p-2.5 bg-background border border-input rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none cursor-pointer"
                >
                  {SHIPMENT_STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {getStatusBadge(status).label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-border">
            <button
              
              type="submit"
              className="w-full md:w-auto bg-primary text-primary-foreground hover:opacity-90 px-10 py-3 rounded-lg font-bold shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Package className="w-5 h-5" /> إنشاء الشحنة
            </button>
          </div>
        </form>

        {/* Loading / Error States */}
        {isLoading && (
          <div className="text-center p-8 bg-card border border-border rounded-xl">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-muted-foreground border-t-primary"></div>
          </div>
        )}

        {/* List of Shipments */}
        {!isLoading && !error && (
          <div className="space-y-4">
            {(Array.isArray(shipments) ? shipments : []).map((shipment) => (
              <div
                key={shipment.id}
                className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all shadow-sm"
              >
                <div className="p-5 md:p-6">
                  {editingShipmentId === shipment.id ? (
                    /* وضع التعديل (Edit Mode) */
                    <div className="space-y-5">
                      <div className="flex items-center justify-between border-b border-border pb-3">
                        <span className="font-bold text-foreground">
                          تعديل الشحنة #{shipment.id}
                        </span>
                        <button
                          onClick={cancelEdit}
                          className="text-muted-foreground hover:text-destructive text-sm font-medium"
                        >
                          ✕ إلغاء
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="space-y-1">
                          <label className="text-[11px] text-muted-foreground">
                            اسم العميل
                          </label>
                          <input
                            type="text"
                            value={editCustomerName}
                            onChange={(e) =>
                              setEditCustomerName(e.target.value)
                            }
                            className="w-full p-2 bg-background border border-input rounded text-sm focus:ring-1 focus:ring-primary outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[11px] text-muted-foreground">
                            رقم الهاتف
                          </label>
                          <input
                            type="text"
                            value={editCustomerPhone}
                            onChange={(e) =>
                              setEditCustomerPhone(e.target.value)
                            }
                            className="w-full p-2 bg-background border border-input rounded text-sm focus:ring-1 focus:ring-primary outline-none text-right"
                            dir="ltr"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[11px] text-muted-foreground">
                            سعر الطلب (د.ل)
                          </label>
                          <input
                            type="number"
                            value={editOrderPrice}
                            onChange={(e) =>
                              setEditOrderPrice(
                                e.target.value ? Number(e.target.value) : "",
                              )
                            }
                            className="w-full p-2 bg-background border border-input rounded text-sm focus:ring-1 focus:ring-primary outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[11px] text-muted-foreground">
                            تكلفة الشحن (د.ل)
                          </label>
                          <input
                            type="number"
                            value={editShippingCost}
                            onChange={(e) =>
                              setEditShippingCost(
                                e.target.value ? Number(e.target.value) : "",
                              )
                            }
                            className="w-full p-2 bg-background border border-input rounded text-sm focus:ring-1 focus:ring-primary outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[11px] text-muted-foreground">
                            رمز التتبع
                          </label>
                          <input
                            type="text"
                            value={editTrackingCode}
                            onChange={(e) =>
                              setEditTrackingCode(e.target.value)
                            }
                            className="w-full p-2 bg-background border border-input rounded text-sm font-mono focus:ring-1 focus:ring-primary outline-none text-right"
                            dir="ltr"
                          />
                        </div>
                        <div className="space-y-1 sm:col-span-2 md:col-span-3">
                          <label className="text-[11px] text-muted-foreground">
                            تحديث الحالة
                          </label>
                          <select
                            value={editStatus}
                            onChange={(e) =>
                              setEditStatus(e.target.value as ShipmentStatus)
                            }
                            className="w-full p-2 bg-background border border-input rounded text-sm focus:ring-1 focus:ring-primary outline-none cursor-pointer"
                          >
                            {SHIPMENT_STATUS_OPTIONS.map((status) => (
                              <option key={status} value={status}>
                                {getStatusBadge(status).label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          onClick={() => handleUpdateShipment(shipment.id)}
                          className="bg-primary text-primary-foreground px-8 py-2.5 rounded-lg hover:opacity-90 transition font-medium text-sm w-full md:w-auto"
                        >
                          حفظ التعديلات
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* وضع العرض (View Mode) */
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div className="space-y-3 w-full">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-xs font-mono bg-muted text-muted-foreground border border-border px-2.5 py-1 rounded-md">
                            #{shipment.id}
                          </span>
                          <h3 className="text-lg font-bold text-foreground">
                            {shipment.customerName}
                          </h3>
                          <span
                            className={`text-xs font-bold px-3 py-1 rounded-full border ${getStatusBadge(shipment.status).classes}`}
                          >
                            {getStatusBadge(shipment.status).label}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <span className="inline-flex items-center gap-1.5 bg-secondary text-secondary-foreground border border-border px-3 py-1.5 rounded-lg text-xs font-medium">
                            <Truck className="w-3.5 h-3.5" />{" "}
                            {shipment.trackingCode}
                          </span>
                          <span
                            className="inline-flex items-center gap-1.5 bg-secondary text-secondary-foreground border border-border px-3 py-1.5 rounded-lg text-xs font-medium text-right"
                            dir="ltr"
                          >
                            {shipment.customerPhone} 📞
                          </span>
                          <span className="inline-flex items-center gap-1.5 bg-secondary text-secondary-foreground border border-border px-3 py-1.5 rounded-lg text-xs font-medium">
                            <DollarSign className="w-3.5 h-3.5" /> الطلب:{" "}
                            {shipment.orderPrice} د.ل
                          </span>
                          <span className="inline-flex items-center gap-1.5 bg-secondary text-secondary-foreground border border-border px-3 py-1.5 rounded-lg text-xs font-medium">
                            <MapPin className="w-3.5 h-3.5" />{" "}
                            {shipment.address}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2 w-full md:w-auto mt-2 md:mt-0 shrink-0">
                        <button
                          onClick={() => startEditing(shipment)}
                          className="flex-1 md:flex-none bg-secondary text-secondary-foreground border border-border px-4 py-2 rounded-lg hover:bg-secondary/80 transition text-sm font-medium"
                        >
                          تعديل
                        </button>
                        <button
                          onClick={() => handleDeleteShipment(shipment.id)}
                          className="flex-1 md:flex-none bg-destructive/10 text-destructive border border-destructive/20 px-4 py-2 rounded-lg hover:bg-destructive/20 transition text-sm font-medium"
                        >
                          حذف
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {shipments.length === 0 && (
              <div className="text-center p-16 bg-card border border-border rounded-xl shadow-sm">
                <Package className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <p className="text-muted-foreground text-lg font-medium">
                  لا توجد شحنات مسجلة حالياً
                </p>
                <p className="text-sm text-muted-foreground/70 mt-1">
                  ابدأ بإضافة أول بوليصة شحن من النموذج أعلاه.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
