"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAppSelector, useAppDispatch } from "@/lib/store/hooks";
import { setIsSidebarCollapsed } from "@/lib/store/slices/globalSlice";
import { Menu, Bell, Settings, User } from "lucide-react";

// 🔥 تعديل 1: استيراد مكونات الشيت (القائمة المنبثقة)
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

// 🔥 تعديل 2: استيراد السايد بار لوضعه داخل القائمة
import Sidebar from "@/components/sidebar/index";

const Navbar = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isSidebarCollapsed = useAppSelector(
    (state) => state.global.isSidebarCollapsed,
  );

  const toggleSidebarDesktop = () => {
    dispatch(setIsSidebarCollapsed(!isSidebarCollapsed));
  };

  return (
    <nav className="sticky top-0 z-40 w-full transition-all duration-300 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          {/* Right Side: Toggle & Search */}
          <div className="flex items-center flex-1 gap-4">
            {/* 🔥 تعديل 3: زر الموبايل (يظهر فقط في الشاشات الصغيرة) */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <button className="p-2 transition-all rounded-xl text-muted-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer">
                    <Menu size={24} />
                  </button>
                </SheetTrigger>

                {/* خصائص الشيت: شفاف وبدون حدود لأن السايد بار له تصميمه الخاص */}
                <SheetContent
                  side="right"
                  onOpenAutoFocus={(e) => e.preventDefault()}
                  className="transition-all duration-300 ease-in-out p-0 w-[280px] bg-transparent border-none shadow-none text-transparent "
                >
                  <SheetTitle className="hidden">القائمة الجانبية</SheetTitle>

                  {/* حاوية لتنسيق العرض */}
                  <div className="w-full h-full [&_aside]:w-full [&_aside]:relative">
                    {/* أهم نقطة: تمرير isMobile={true} ليظهر مفتوحاً دائماً */}
                    <Sidebar isMobile={true} />
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* 🔥 تعديل 4: زر الكمبيوتر (يظهر فقط في الشاشات الكبيرة) */}
            <button
              onClick={toggleSidebarDesktop}
              className="hidden md:block p-2 transition-all rounded-xl text-muted-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer"
            >
              <Menu size={24} />
            </button>

            {/* Premium Search Bar */}
            <div className="relative items-center hidden max-w-md lg:flex group">
              {/* محتوى البحث (كما هو في كودك) */}
            </div>
          </div>

          {/* Left Side: Actions & Profile */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Quick Actions */}
            <div className="flex items-center gap-1 p-1">
              <button className="relative p-2 transition-all rounded-xl text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                <Bell size={18} />
                <span className="absolute top-2 left-2 w-2 h-2 bg-destructive rounded-full border-2 border-background" />
              </button>

              <button className="hidden p-2 transition-all rounded-xl sm:block text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                <Settings size={18} />
              </button>
            </div>

            <div className="hidden w-px h-8 bg-border sm:block" />

            {/* User Profile Section */}
            <div className="flex items-center gap-3 pl-2 transition-opacity cursor-pointer group">
              <div className="hidden text-left sm:block">
                <p className="text-xs font-bold text-foreground">مستخدم</p>
                <p className="text-[10px] text-muted-foreground">
                  مسؤول النظام
                </p>
              </div>

              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-primary p-[1.5px]">
                  <div className="flex items-center justify-center w-full h-full bg-background rounded-[9px] overflow-hidden">
                    <User size={20} className="text-muted-foreground" />
                  </div>
                </div>
                <div className="absolute -bottom-1 -left-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-background rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
