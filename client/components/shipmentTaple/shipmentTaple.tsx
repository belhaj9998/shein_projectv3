"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  fetchAllShipments,
  fetchShipmentsByPhone,
  createShipment,
  updateShipment,
  deleteShipment,
  clearError,
} from "@/lib/store/slices/shipmentSlice";
import {
  SHIPMENT_STATUS_OPTIONS,
  Shipment,
  ShipmentStatus,
} from "../../types/types.shipment";
import {
  Package,
  User,
  MapPin,
  DollarSign,
  Truck,
  Hash,
  Phone,
  Filter,
  Search,
} from "lucide-react";

export default function ShipmentTaple() {
  const dispatch = useAppDispatch();
  const { shipments, isLoading, error } = useAppSelector(
    (state) => state.shipment,
  );

  const [newCustomerName, setNewCustomerName] = useState("");
  const [newCustomerPhone, setNewCustomerPhone] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [newWeight, setNewWeight] = useState<number | "">("");
  const [newOrderPrice, setNewOrderPrice] = useState<number | "">("");
  const [newTrackingCode, setNewTrackingCode] = useState("");
  const [newShippingCost, setNewShippingCost] = useState<number | "">("");
  const [newStatus, setNewStatus] = useState<ShipmentStatus>("UNDER_REVIEW");
  const [newItemsCount, setNewItemsCount] = useState<number | "">("");
  const [searchPhone, setSearchPhone] = useState("");
  const [statusFilter, setStatusFilter] = useState<ShipmentStatus | "ALL">(
    "ALL",
  );
  const [newCreateModel, setNewCreateModel] = useState(false);
  const [editCustomerName, setEditCustomerName] = useState("");
  const [editCustomerPhone, setEditCustomerPhone] = useState("");
  const [editAddress, setEditAddress] = useState("");
  const [editWeight, setEditWeight] = useState<number | "">("");
  const [editOrderPrice, setEditOrderPrice] = useState<number | "">("");
  const [editTrackingCode, setEditTrackingCode] = useState("");
  const [editShippingCost, setEditShippingCost] = useState<number | "">("");
  const [editItemsCount, setEditItemsCount] = useState<number | "">("");
  const [editStatus, setEditStatus] = useState<ShipmentStatus>();
  const [editingShipmentId, setEditingShipmentId] = useState<number | null>(
    null,
  );

  useEffect(() => {
    dispatch(fetchAllShipments());
  }, [dispatch]);

  const getStatusBadge = (status: ShipmentStatus) => {
    const statusColor: Record<string, { label: string; classes: string }> = {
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
        label: "غادرت مطار مخازن شي ان",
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
      statusColor[status] || {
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
      !newOrderPrice ||
      !newItemsCount
    ) {
      alert("يرجى ملء جميع الحقول المطلوبة");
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
          itemsCount: newItemsCount ? Number(newItemsCount) : undefined,
          exist: true,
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
      setNewItemsCount("");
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
    setEditItemsCount(shipment.itemsCount || "");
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
            itemsCount: Number(editItemsCount),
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

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault(); // 1. نمنع تحديث الصفحة عند الضغط على Enter

    try {
      // 2. اللمسة الاحترافية: نستخدم trim() لمسح أي مسافات فارغة كتبها المستخدم بالخطأ
      if (searchPhone.trim() !== "") {
        // السيناريو الأول: يوجد رقم هاتف حقيقي
        await dispatch(fetchShipmentsByPhone(searchPhone)).unwrap();
      } else {
        // السيناريو الثاني: مربع البحث فارغ
        await dispatch(fetchAllShipments()).unwrap();
      }
    } catch (error: any) {
      alert("حدث خطأ أثناء البحث: " + error);
    }
  };

  const handleDeleteShipment = async (id: number) => {
    // 1. حارس البوابة (رسالة التأكيد)
    if (!confirm("هل أنت متأكد أنك تريد حذف هذه الشحنة نهائياً؟")) return;

    try {
      // 2. إرسال أمر الحذف للسيرفر (لاحظ الـ await والقوسين)
      await dispatch(deleteShipment(id)).unwrap();

      // 3. رسالة النجاح اللي إنت اقترحتها الممتازة ✅
      alert("تم حذف الشحنة بنجاح! 🗑️");
    } catch (error: any) {
      // 4. رسالة الفشل
      alert("فشل الحذف: " + error);
    }
  };

  const filteredShipments = (shipments || []).filter((shipment) => {
    if (statusFilter === "ALL") return true;
    return shipment.status === statusFilter;
  });
  return (
    // استخدمنا bg-background و text-foreground بدلاً من الألوان الثابتة
    <div className="w-full space-y-4 p-0 md:p-0 bg-background text-foreground min-h-screen">
      {/* ========================================= */}
      {/* 1. القسم العلوي (الرأس + البحث + زر الإضافة) */}
      {/* ========================================= */}
      {/* استخدمنا bg-card كخلفية للصندوق، و border-border للحدود */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-card p-4 rounded-xl border border-border">
        {/* أ. العنوان والأيقونة */}
        <div className="flex items-center gap-2">
          {/* text-primary سيأخذ اللون الأساسي من ملفك */}
          <Package className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-bold">جميع الشحنات</h2>
        </div>

        {/* ب. منطقة البحث والأزرار (وضعناها داخل form لكي يعمل الـ Enter) */}
        {/* ب. منطقة البحث + الفلتر + الأزرار */}
        <form
          onSubmit={handleSearch}
          className="flex flex-wrap items-center gap-3 w-full md:w-auto"
        >
          {/* 1. مربع البحث */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="بحث برقم الهاتف..."
              value={searchPhone}
              onChange={(e) => setSearchPhone(e.target.value)}
              className="w-full bg-background border border-input text-foreground px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-ring transition-all"
            />
          </div>

          {/* 2. فلتر الحالات (الجديد ✨) */}
          <div className="relative w-full md:w-auto">
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as ShipmentStatus | "ALL")
              }
              // appearance-none تخفي السهم الافتراضي القبيح للمتصفح لنضع سهماً أجمل
              className="w-full md:w-auto appearance-none bg-background border border-input text-foreground px-4 py-2 pr-8 pl-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-ring transition-all cursor-pointer"
            >
              <option value="ALL">كل الحالات</option>
              <option value="UNDER_REVIEW">قيد المراجعة</option>
              <option value="CONFIRMED">تم التأكيد</option>
              <option value="PROCESSING">تجهيز شي إن</option>
              <option value="SHIPPED_FROM_ORIGIN">
                غادرت مطار مخازن شي ان
              </option>
              <option value="IN_UAE">وصلت الإمارات</option>
              <option value="TO_LIBYA">في الطريق لليبيا</option>
              <option value="IN_LIBYA">وصلت ليبيا</option>
              <option value="IN_TRIPOLI">وصلت طرابلس</option>
              <option value="CUSTOMS_CLEARANCE">تخليص جمركي</option>
              <option value="CUSTOMS_CLEARED">تم التخليص</option>
              <option value="AT_WAREHOUSE">في المخزن</option>
              <option value="WITH_COURIER">مع المندوب</option>
              <option value="OUT_FOR_DELIVERY">جاري التوصيل</option>
              <option value="DELIVERED">تم التسليم</option>
            </select>
            {/* أيقونة سهم صغيرة مخصصة للفلتر */}
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
              <svg
                className="w-4 h-4 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </div>
          </div>

          {/* 3. زر إضافة شحنة */}
          <button
            type="button"
            onClick={() => setNewCreateModel(true)}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 whitespace-nowrap w-full md:w-auto"
          >
            <span>+</span>
            <span>شحنة جديدة</span>
          </button>
        </form>
      </div>
      {/* ========================================= */}
      {/* 3. نافذة إنشاء شحنة جديدة (Create Modal) */}
      {/* ========================================= */}
      {newCreateModel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-card border border-border w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* رأس النافذة */}
            <div className="p-6 border-b border-border flex justify-between items-center bg-muted/10">
              <h2 className="text-xl font-bold text-foreground">
                📦 إنشاء شحنة جديدة
              </h2>
              <button
                onClick={() => setNewCreateModel(false)}
                className="text-muted-foreground hover:text-destructive transition-colors p-1"
              >
                ✕
              </button>
            </div>

            {/* محتوى الفورم */}
            <form
              onSubmit={(e) => {
                handleCreateShipment(e);
                // إغلاق النافذة بعد الإرسال
                setNewCreateModel(false);
              }}
              className="p-6 overflow-y-auto space-y-4 flex-1"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* الحقول المطلوبة */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    اسم العميل *
                  </label>
                  <input
                    type="text"
                    required
                    value={newCustomerName}
                    onChange={(e) => setNewCustomerName(e.target.value)}
                    className="w-full bg-background border border-input px-3 py-2 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                    placeholder="مثال: أحمد محمد"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    رقم الهاتف *
                  </label>
                  <input
                    type="text"
                    required
                    value={newCustomerPhone}
                    onChange={(e) => setNewCustomerPhone(e.target.value)}
                    className="w-full bg-background border border-input px-3 py-2 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                    placeholder="09X XXX XXXX"
                    dir="ltr"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    العنوان *
                  </label>
                  <input
                    type="text"
                    required
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    className="w-full bg-background border border-input px-3 py-2 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                    placeholder="المدينة، المنطقة"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    رقم التتبع *
                  </label>
                  <input
                    type="text"
                    required
                    value={newTrackingCode}
                    onChange={(e) => setNewTrackingCode(e.target.value)}
                    className="w-full bg-background border border-input px-3 py-2 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                    placeholder="SH-..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    سعر الطلبية (LYD) *
                  </label>
                  <input
                    type="number"
                    required
                    value={newOrderPrice}
                    onChange={(e) =>
                      setNewOrderPrice(
                        e.target.value ? Number(e.target.value) : "",
                      )
                    }
                    className="w-full bg-background border border-input px-3 py-2 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                    placeholder="0.00"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    عدد القطع طلبية *
                  </label>
                  <input
                    type="number"
                    required
                    value={newItemsCount}
                    onChange={(e) =>
                      setNewItemsCount(
                        e.target.value ? Number(e.target.value) : "",
                      )
                    }
                    className="w-full bg-background border border-input px-3 py-2 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                    placeholder="0.00"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    تكلفة الشحن (اختياري)
                  </label>
                  <input
                    type="number"
                    value={newShippingCost}
                    onChange={(e) =>
                      setNewShippingCost(
                        e.target.value ? Number(e.target.value) : "",
                      )
                    }
                    className="w-full bg-background border border-input px-3 py-2 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                    placeholder="0.00"
                  />
                </div>
              </div>

              {/* أزرار الحفظ والإلغاء */}
              <div className="pt-6 mt-6 border-t border-border flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setNewCreateModel(false)}
                  className="px-6 py-2 rounded-lg font-medium bg-muted text-muted-foreground hover:bg-muted/80 transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-lg font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  إنشاء شحنة جديدة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================= */}
      {/* 2. منطقة الجدول (Table Area) */}
      {/* ========================================= */}
      <div className="bg-card rounded-xl border border-border overflow-x-auto">
        {/* أضفنا whitespace-nowrap لمنع تداخل النصوص في الشاشات الصغيرة */}
        <table className="w-full text-right border-collapse whitespace-nowrap">
          {/* رأس الجدول (عناوين الأعمدة) */}
          <thead className="bg-muted/50 border-b border-border text-muted-foreground text-sm">
            <tr>
              <th className="p-4 font-medium">رقم الشحنة</th>
              <th className="p-4 font-medium">العميل / الهاتف</th>
              <th className="p-4 font-medium"> عدد القطع </th>
              <th className="p-4 font-medium">الإجمالي</th>
              <th className="p-4 font-medium text-center">الحالة</th>
              <th className="p-4 font-medium text-center">الإجراءات</th>
            </tr>
          </thead>

          {/* جسم الجدول (البيانات الحقيقية) - نفتح tbody واحد فقط! */}
          <tbody className="divide-y divide-border">
            {/* 1. حالة التحميل (Loading) */}
            {isLoading ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-muted-foreground font-medium"
                >
                  جاري تحميل الشحنات... ⏳
                </td>
              </tr>
            ) : /* 2. حالة وجود خطأ (Error) */
            error ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-destructive font-medium"
                >
                  حدث خطأ في جلب البيانات: {error}
                </td>
              </tr>
            ) : /* 3. حالة عدم وجود شحنات (Empty) */
            filteredShipments.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-muted-foreground"
                >
                  لا توجد شحنات لعرضها حالياً.
                </td>
              </tr>
            ) : (
              /* 4. حالة النجاح: رسم الشحنات الحقيقية (Success) */
              filteredShipments.map((shipment) => {
                const badge = getStatusBadge(shipment.status);

                // =========================================
                // أ. وضع التعديل (Edit Mode)
                // =========================================
                if (editingShipmentId === shipment.id) {
                  return (
                    <tr key={shipment.id} className="bg-muted/20">
                      <td className="p-4">
                        <input
                          type="text"
                          value={editTrackingCode}
                          onChange={(e) => setEditTrackingCode(e.target.value)}
                          className="w-full bg-background border border-input text-foreground px-2 py-1 rounded text-sm focus:ring-1 focus:ring-ring"
                          placeholder="رقم التتبع"
                        />
                      </td>
                      <td className="p-4 space-y-2">
                        <input
                          type="text"
                          value={editCustomerName}
                          onChange={(e) => setEditCustomerName(e.target.value)}
                          className="w-full bg-background border border-input text-foreground px-2 py-1 rounded text-sm focus:ring-1 focus:ring-ring"
                          placeholder="اسم العميل"
                        />
                        <input
                          type="text"
                          value={editCustomerPhone}
                          onChange={(e) => setEditCustomerPhone(e.target.value)}
                          className="w-full bg-background border border-input text-foreground px-2 py-1 rounded text-sm focus:ring-1 focus:ring-ring mt-2"
                          placeholder="رقم الهاتف"
                          dir="ltr"
                        />
                      </td>
                      <td className="p-4">
                        <input
                          type="number"
                          value={editOrderPrice}
                          onChange={(e) =>
                            setEditOrderPrice(
                              e.target.value ? Number(e.target.value) : "",
                            )
                          }
                          className="w-full bg-background border border-input text-foreground px-2 py-1 rounded text-sm focus:ring-1 focus:ring-ring"
                          placeholder="الإجمالي"
                        />
                      </td>
                      <td className="p-4 text-center">
                        <select
                          value={editStatus}
                          onChange={(e) =>
                            setEditStatus(e.target.value as ShipmentStatus)
                          }
                          className="w-full bg-background border border-input text-foreground px-2 py-1 rounded text-sm focus:ring-1 focus:ring-ring text-center"
                        >
                          <option value="UNDER_REVIEW">قيد المراجعة</option>
                          <option value="DELIVERED">تم التسليم</option>
                          {/* أضف باقي الحالات التي تحتاجها في التعديل هنا */}
                        </select>
                      </td>
                       <td className="p-4 text-center">
                        <select
                          value={editStatus}
                          onChange={(e) =>
                            setEditStatus(e.target.value as ShipmentStatus)
                          }
                          className="w-full bg-background border border-input text-foreground px-2 py-1 rounded text-sm focus:ring-1 focus:ring-ring text-center"
                        >
                          <option value="UNDER_REVIEW">قيد المراجعة</option>
                          <option value="DELIVERED">تم التسليم</option>
                          {/* أضف باقي الحالات التي تحتاجها في التعديل هنا */}
                        </select>
                      </td>
                      <td className="p-4">
                        <div className="flex justify-center items-center gap-2">
                          <button
                            onClick={() => handleUpdateShipment(shipment.id)}
                            className="p-2 text-primary hover:bg-primary/10 transition-colors rounded-lg font-bold"
                            title="حفظ"
                          >
                            ✅
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="p-2 text-destructive hover:bg-destructive/10 transition-colors rounded-lg font-bold"
                            title="إلغاء"
                          >
                            ❌
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                }

                // =========================================
                // ب. وضع العرض (View Mode)
                // =========================================
                return (
                  <tr
                    key={shipment.id}
                    className="hover:bg-muted/10 transition-colors"
                  >
                    {/* رقم الشحنة */}
                    <td className="p-4">
                      <div className="font-medium text-foreground">
                        {shipment.trackingCode || `#${shipment.id}`}
                      </div>
                    </td>

                    {/* العميل والهاتف */}
                    <td className="p-4">
                      <div className="font-medium text-foreground">
                        {shipment.customerName}
                      </div>
                      <div
                        className="text-xs text-muted-foreground mt-1"
                        dir="ltr"
                      >
                        {shipment.customerPhone}
                      </div>
                    </td>

                    {/* الإجمالي */}
                    <td className="p-4">
                      <div className="font-medium text-foreground">
                         {shipment.itemsCount} 
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-foreground">
                        LYD {shipment.orderPrice}
                      </div>
                      {shipment.shippingCost && (
                        <div className="text-xs text-muted-foreground mt-1">
                          شحن: {shipment.shippingCost}
                        </div>
                      )}
                    </td>

                    {/* الحالة (بالبادج الملون) */}
                    <td className="p-4 text-center">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${badge.classes}`}
                      >
                        {badge.label}
                      </span>
                    </td>

                    {/* الإجراءات (زر التعديل والحذف) */}
                    <td className="p-4">
                      <div className="flex justify-center items-center gap-2">
                        <button
                          onClick={() => startEditing(shipment)}
                          className="p-2 text-muted-foreground hover:text-primary transition-colors rounded-lg hover:bg-muted"
                          title="تعديل"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDeleteShipment(shipment.id)}
                          className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded-lg hover:bg-destructive/10"
                          title="حذف"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
