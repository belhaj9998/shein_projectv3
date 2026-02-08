"use client";
import globalReducer from "@/lib/store/slices/globalSlice";
import { useAppSelector, useAppDispatch } from "@/lib/store/hooks";
import { useRouter } from "next/navigation";
import {
  Menu,
  Moon,
  Sun,
  Bell,
  Settings,
  User,
  ChevronDown,
} from "lucide-react";

const Navbar =() => {
    const router =useRouter()
    const dispatch = useAppDispatch();
    const isSidebarCollapsed = useAppSelector((state) => state.global.isSidebarCollapsed);
    return (
        <nav className="sticky top-0 z-40 w-full transition-all duration-300 bg-background/90 backdrop-blur-md border-b border-border">
  <div className="px-4 py-3 sm:px-6">
    <div className="flex items-center justify-between gap-4">

      {/* Right Side: Toggle & Search */}
      <div className="flex items-center flex-1 gap-4">
        {/* زر فتح وإغلاق القائمة (يمكنك إضافته هنا لاحقاً) */}
        
        {/* Premium Search Bar */}
        <div className="relative items-center hidden max-w-md lg:flex group">
          {/* محتوى البحث */}
        </div>
      </div>

      {/* Left Side: Actions & Profile */}
      <div className="flex items-center gap-2 sm:gap-4">

        {/* Quick Actions */}
        <div className="flex items-center gap-1 p-1">
          {/* زر التنبيهات */}
          <button className="relative p-2 transition-all rounded-xl text-muted-foreground hover:bg-accent hover:text-accent-foreground">
            <Bell size={18} />
            <span className="absolute top-2 left-2 w-2 h-2 bg-destructive rounded-full border-2 border-background" />
          </button>

          {/* زر الإعدادات */}
          <button className="hidden p-2 transition-all rounded-xl sm:block text-muted-foreground hover:bg-accent hover:text-accent-foreground">
            <Settings size={18} />
          </button>
        </div>

        {/* Vertical Divider */}
        <div className="hidden w-px h-8 bg-border sm:block" />

        {/* User Profile Section (معتبرين المستخدم داخل افتراضياً كما طلبت) */}
        <div className="flex items-center gap-3 pl-2 transition-opacity cursor-pointer group">
          <div className="hidden text-left sm:block">
            <p className="text-xs font-bold text-foreground">مستخدم</p>
            <p className="text-[10px] text-muted-foreground">مسؤول النظام</p>
          </div>
          
          <div className="relative">
            {/* إطار الصورة باستخدام الـ Primary color المعرف في CSS */}
            <div className="w-10 h-10 rounded-xl bg-primary p-[1.5px]">
              <div className="flex items-center justify-center w-full h-full bg-background rounded-[9px] overflow-hidden">
                <User size={20} className="text-muted-foreground" />
              </div>
            </div>
            {/* نقطة الحالة (Active) */}
            <div className="absolute -bottom-1 -left-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-background rounded-full" />
          </div>
        </div>

      </div>
    </div>
  </div>
</nav>
    );
}

export default Navbar;