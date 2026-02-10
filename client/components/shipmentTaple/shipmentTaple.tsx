"use client";

import { useState } from "react";
import { Search, Filter, Package } from "lucide-react"; // تم إزالة التكرار في الاستدعاء
import { ShipmentStatus } from "@/types/types.shipment"; // تأكد من أن هذا المسار صحيح ويحتوي على تعريف ShipmentStatus


const MOCK_DATA = [
  { id: "#SH-10234", date: "2024-02-09", status: "DELIVERED", items: 4, price: "150 LYD" },
  { id: "#SH-10235", date: "2024-02-08", status: "IN_TRIPOLI", items: 2, price: "85 LYD" },
  { id: "#SH-10236", date: "2024-02-07", status: "PROCESSING", items: 12, price: "420 LYD" },
  { id: "#SH-10237", date: "2024-02-05", status: "UNDER_REVIEW", items: 1, price: "30 LYD" },
  { id: "#SH-10238", date: "2024-02-01", status: "SHIPPED_FROM_ORIGIN", items: 3, price: "110 LYD" },
];

export default function ShipmentsTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("ALL");

  const getStatusConfig = (status: ShipmentStatus) => {
    switch (status) {
      case "UNDER_REVIEW": return { label: "قيد المراجعة", color: "text-chart-4 bg-chart-4/10" };
      case "CONFIRMED": return { label: "تم التأكيد", color: "text-chart-4 bg-chart-4/15" };
      case "PROCESSING": return { label: "قيد المعالجة في شي إن", color: "text-chart-4 bg-chart-4/15" };
      
      case "SHIPPED_FROM_ORIGIN": return { label: "غادرت المصدر", color: "text-chart-1 bg-chart-1/10" };
      case "IN_UAE": return { label: "وصلت الإمارات", color: "text-chart-1 bg-chart-1/10" };
      case "TO_LIBYA": return { label: "في الطريق إلى ليبيا", color: "text-chart-1 bg-chart-1/15" };
      case "IN_LIBYA": return { label: "وصلت ليبيا", color: "text-primary bg-primary/10" };
      case "IN_TRIPOLI": return { label: "وصلت طرابلس", color: "text-primary bg-primary/15" };

      case "CUSTOMS_CLEARANCE": return { label: "التخليص الجمركي", color: "text-chart-3 bg-chart-3/15" };
      case "CUSTOMS_CLEARED": return { label: "تم التخليص", color: "text-chart-2 bg-chart-2/15" };
      case "AT_WAREHOUSE": return { label: "في المخزن", color: "text-chart-2 bg-chart-2/15" };
      case "WITH_COURIER": return { label: "مع المندوب", color: "text-chart-5 bg-chart-5/15" };
      case "OUT_FOR_DELIVERY": return { label: "خرجت للتوصيل", color: "text-chart-5 bg-chart-5/20" };
      case "DELIVERED": return { label: "تم التسليم", color: "text-chart-2 bg-chart-2/20" };
      
      default: return { label: status, color: "text-muted-foreground bg-muted" };
    }
  };

  const filteredData = MOCK_DATA.filter((item) => {
    const matchesSearch = item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "ALL" || item.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div dir="rtl" className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Package className="w-5 h-5 text-primary" />
          جميع الشحنات
        </h3>
        
        <div className="flex gap-2 w-full sm:w-auto">
          {/* مربع البحث */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="بحث برقم الشحنة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background pr-9 pl-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* فلتر الحالات - تم إضافة جميع الحالات هنا */}
          <div className="relative w-full sm:w-48">
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <Filter className="h-4 w-4 text-muted-foreground" />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="h-10 w-full cursor-pointer appearance-none rounded-md border border-input bg-background pr-9 pl-8 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="ALL">كل الحالات</option>
              <optgroup label="قيد الانتظار">
                <option value="UNDER_REVIEW">قيد المراجعة</option>
                <option value="CONFIRMED">تم التأكيد</option>
                <option value="PROCESSING">تجهيز في شي إن</option>
              </optgroup>
              <optgroup label="الشحن الدولي">
                <option value="SHIPPED_FROM_ORIGIN">غادرت المصدر</option>
                <option value="IN_UAE">وصلت الإمارات</option>
                <option value="TO_LIBYA">في الطريق لليبيا</option>
              </optgroup>
              <optgroup label="الوصول المحلي">
                <option value="IN_LIBYA">وصلت ليبيا</option>
                <option value="IN_TRIPOLI">وصلت طرابلس</option>
                <option value="CUSTOMS_CLEARANCE">تخليص جمركي</option>
                <option value="CUSTOMS_CLEARED">تم التخليص</option>
              </optgroup>
              <optgroup label="التوصيل">
                <option value="AT_WAREHOUSE">في المخزن</option>
                <option value="WITH_COURIER">مع المندوب</option>
                <option value="OUT_FOR_DELIVERY">جاري التوصيل</option>
                <option value="DELIVERED">تم التسليم</option>
              </optgroup>
            </select>
          </div>
        </div>
      </div>

      {/* الجدول */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="w-full overflow-x-auto max-w-[calc(100vw-5rem)] md:max-w-full">
          <table className="w-full text-sm text-right">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium whitespace-nowrap">رقم الشحنة</th>
                <th className="px-4 py-3 font-medium whitespace-nowrap">تاريخ الطلب</th>
                <th className="px-4 py-3 font-medium whitespace-nowrap">عدد القطع</th>
                <th className="px-4 py-3 font-medium whitespace-nowrap">الحالة</th>
                <th className="px-4 py-3 font-medium whitespace-nowrap">الإجمالي</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredData.length > 0 ? (
                filteredData.map((shipment) => {
                  const statusConfig = getStatusConfig(shipment.status as ShipmentStatus);
                  return (
                    <tr key={shipment.id} className="group hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-foreground">{shipment.id}</td>
                      <td className="px-4 py-3 text-muted-foreground">{shipment.date}</td>
                      <td className="px-4 py-3 text-muted-foreground">{shipment.items} قطع</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${statusConfig.color}`}>
                          {statusConfig.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-bold text-foreground">{shipment.price}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-muted-foreground">
                    لا توجد شحنات تطابق بحثك.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}