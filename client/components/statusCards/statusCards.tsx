"use client";
import { Package, Clock, Truck, CheckCircle2 } from "lucide-react";

export default function DashboardStats() {
  return (
    // إضافة dir="rtl" هنا لقلب الاتجاه للعربية
    <div dir="rtl" className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 p-0">
      
      {/* 1. بطاقة: الكل (رمادي) */}
      <StatCard
        title="الكل"
        value="0"
        description="شحنة مسجلة"
        icon={<Package className="h-6 w-6" />}
        // نستخدم secondary من ملفك للألوان الرمادية
        badgeColor="bg-secondary text-secondary-foreground"
        iconBgColor="bg-secondary/50"
        iconColor="text-secondary-foreground"
      />

      {/* 2. بطاقة: انتظار (أصفر) */}
      <StatCard
        title="انتظار"
        value="0"
        description="قيد المعالجة"
        icon={<Clock className="h-6 w-6" />}
        // chart-4 هو الأصفر في إعداداتك (Hue ~84)
        badgeColor="bg-chart-4/15 text-chart-4"
        iconBgColor="bg-chart-4/10"
        iconColor="text-chart-4"
      />

      {/* 3. بطاقة: شحن (بنفسجي) */}
      <StatCard
        title="شحن"
        value="0"
        description="في الطريق"
        icon={<Truck className="h-6 w-6" />}
        // chart-1 يميل للون الداكن/البنفسجي في الوضع الليلي حسب ملفك
        badgeColor="bg-chart-1/15 text-chart-1"
        iconBgColor="bg-chart-1/10"
        iconColor="text-chart-1"
      />

      {/* 4. بطاقة: مكتمل (أخضر) */}
      <StatCard
        title="مكتمل"
        value="0"
        description="تمت بنجاح"
        icon={<CheckCircle2 className="h-6 w-6" />}
        // chart-2 أو chart-5 للأخضر (سأستخدم chart-2 هنا)
        badgeColor="bg-chart-2/15 text-chart-2"
        iconBgColor="bg-chart-2/10"
        iconColor="text-chart-2"
      />

    </div>
  );
}

function StatCard({
  title,
  value,
  description,
  icon,
  badgeColor,
  iconBgColor,
  iconColor,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  badgeColor: string;
  iconBgColor: string;
  iconColor: string;
}) {
  return (
    <div className="flex h-36 flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm">
      {/* القسم العلوي: العنوان والأيقونة */}
      <div className="flex items-start justify-between">
        {/* العنوان (Badge) */}
        <span className={`rounded-md px-2.5 py-1 text-xs font-bold ${badgeColor}`}>
          {title}
        </span>
        {/* الأيقونة (مع خلفية دائرية مربعة) */}
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBgColor} ${iconColor}`}>
          {icon}
        </div>
      </div>

      {/* القسم السفلي: الرقم والوصف */}
      <div className="flex flex-col items-start space-y-1">
        <span className="text-3xl font-bold text-card-foreground">
            {value}
        </span>
        <span className="text-sm font-medium text-muted-foreground">
            {description}
        </span>
      </div>
    </div>
  );
}


