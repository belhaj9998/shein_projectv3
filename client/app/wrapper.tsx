"use client";

import React from "react";
import Navbar from "@/components/navbar/navbar";
import Sidebar from "@/components/sidebar/index";
import { usePathname, useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/store/hooks";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const isSidebarCollapsed = useAppSelector(
    (state) => state.global.isSidebarCollapsed,
  );

  const pathname = usePathname();
  const router = useRouter();

  const isPublicPage =
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/forgot-password" ||
    pathname === "/";

  return (
    <div
      dir="rtl"
      // أضفنا overflow-x-hidden لمنع السكرول الجانبي في الموبايل
      className="bg-background text-foreground w-full min-h-screen flex transition-colors duration-300 overflow-x-hidden"
    >
      {/* 🔥 تعديل 1: إخفاء السايد بار الثابت في الموبايل */}
      {/* استخدمنا hidden md:block: هذا يعني اختفِ في الموبايل واظهر في الكمبيوتر فقط */}
      {!isPublicPage && (
        <div className="hidden md:block">
          <Sidebar />
        </div>
      )}

      <div
        // 🔥 تعديل 2: تصفير الهوامش في الموبايل
        // بدلاً من mr-20 و mr-72، استخدمنا md:mr-20 و md:mr-72
        // هذا يعني: طبق الهامش في الكمبيوتر فقط، وفي الموبايل اجعل الهامش صفراً
        className={`flex-1 transition-all duration-500 ease-in-out min-h-screen w-full
        ${!isPublicPage ? (isSidebarCollapsed ? "md:mr-20" : "md:mr-72") : ""}`}
      >
        {/* عرض الناف بار فقط في الصفحات غير العامة */}
        {!isPublicPage && <Navbar />}

        <main
          className={`
        ${!isPublicPage ? "p-4 sm:p-6" : ""} 
        bg-transparent min-h-[calc(100vh-64px)] transition-all duration-300 w-full
      `}
        >
          <div className="max-w-[1600px] mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  return <Layout>{children}</Layout>;
};

export default Wrapper;
