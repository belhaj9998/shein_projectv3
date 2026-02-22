import ShipmentsTable from "@/components/shipmentTaple/shipmentTaple";
import DashboardStats from "@/components/statusCards/statusCards";

export default function DashboardPage() {
  return (
    <div dir="rtl" className="flex-1 space-y-8 p-8 pt-6">
      {/* 1. قسم العنوان والترحيب */}
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            لوحة التحكم
          </h2>
          <p className="text-muted-foreground">
            مرحباً بك، إليك ملخص لحالة شحناتك والعمليات الأخيرة.
          </p>
        </div>

        {/* زر إضافي (اختياري) مثلاً: تحديث البيانات */}
        {/* <Button>تحديث</Button> */}
      </div>

      {/* 2. قسم الإحصائيات (البطاقات الأربعة) */}
      <DashboardStats />

      {/* 3. قسم الجدول (البحث والفلتر والبيانات) */}
      <ShipmentsTable />
    </div>
  );
}
