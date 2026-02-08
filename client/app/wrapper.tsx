"use client";

import React from "react";
import Navbar from "@/components/navbar/navbar";
import Sidebar from "@/components/sidebar/index";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/store/hooks";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const isSidebarCollapsed = useAppSelector(
    (state) => state.global.isSidebarCollapsed,
  );
  //   const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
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
      className="bg-background text-foreground w-full min-h-screen flex transition-colors duration-300"
    >
      {/* عرض السايد بار فقط في الصفحات غير العامة */}
      {!isPublicPage && <Sidebar />}

      <div
        className={`flex-1 transition-all duration-500 ease-in-out min-h-screen 
      ${!isPublicPage ? (isSidebarCollapsed ? "mr-20" : "mr-72") : ""}`}
      >
        {/* عرض الناف بار فقط في الصفحات غير العامة */}
        {!isPublicPage && <Navbar />}

        <main
          className={`
        ${!isPublicPage ? "p-4 sm:p-6" : ""} 
        bg-transparent min-h-[calc(100vh-64px)] transition-all duration-300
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
