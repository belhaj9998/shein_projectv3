"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setIsSidebarCollapsed } from "@/lib/store/slices/globalSlice";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardList,
  Settings,
  ChevronRight,
  ChevronLeft,
  CircleUser,
  LogOut,
  Search,
  Shield,
} from "lucide-react";

interface SidebarLinkProps {
  href: string;
  icon: React.ElementType;
  label: string;
  isCollapsed: boolean;
  isActive: boolean;
}

const SidebarLink = ({
  href,
  icon: Icon,
  label,
  isCollapsed,
  isActive,
}: SidebarLinkProps) => {
  return (
    <Link href={href} className="block group">
      <div
        className={`relative flex items-center gap-3 px-4 py-3.5 mx-3 rounded-xl 
          transition-all duration-300 ${
            isActive
              ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg"
              : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          } ${isCollapsed ? "justify-center px-2" : ""}`}
      >
        <Icon
          size={22}
          className={`shrink-0 transition-transform duration-300 ${
            isActive ? "scale-110" : "group-hover:scale-110"
          }`}
        />
        {!isCollapsed && (
          <span className="font-medium whitespace-nowrap overflow-hidden transition-all duration-300">
            {label}
          </span>
        )}

        {/* Active Indicator Glow - باستخدام ألوان الـ Foreground */}
        {isActive && !isCollapsed && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-sidebar-primary-foreground rounded-r-full shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
        )}

        {/* Tooltip for collapsed mode - باستخدام ألوان الـ Popover */}
        {isCollapsed && (
          <div className="absolute left-full ml-4 px-3 py-2 bg-popover text-popover-foreground text-xs rounded-md border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-md">
            {label}
          </div>
        )}
      </div>
    </Link>
  );
};

const Sidebar = () => {
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const isCollapsed = useAppSelector(
    (state) => state.global.isSidebarCollapsed,
  );
  //     onst user = useAppSelector((state) => state.auth.user);
  //   const userPermissions = user?.permissions ?? [];

  // const hasPermission = (code: string) => userPermissions.includes(code);

  const toggleSidebar = () => {
    dispatch(setIsSidebarCollapsed(!isCollapsed));
  };

  const allMenuItems = [
    { href: "/", icon: LayoutDashboard, label: "الرئيسية" },
    { href: "/department", icon: BookOpen, label: "الأقسام" },
    { href: "/student", icon: Users, label: "الطلاب" },
    { href: "/course", icon: GraduationCap, label: "الدورات" },
    { href: "/enrollment", icon: ClipboardList, label: "التسجيل" },
    { href: "/user", icon: CircleUser, label: "المستخدمين" },
    { href: "/permission", icon: Shield, label: "الصلاحيات" },
    { href: "/setting", icon: Settings, label: "ضبط" },
  ];
  // const menuItems = allMenuItems.filter((item) => hasPermission(item.permission));
  return (
    <aside
      className={`fixed right-0 top-0 h-screen bg-sidebar text-sidebar-foreground transition-all duration-500 ease-in-out z-50 border-l border-sidebar-border shadow-2xl ${
        isCollapsed ? "w-20" : "w-72"
      }`}
    >
      {/* Background Decor - جعلت الشفافية أقل لتناسب الثيم العام */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-sidebar-primary rounded-full blur-[100px]" />
        <div className="absolute bottom-48 -left-24 w-48 h-48 bg-sidebar-primary rounded-full blur-[80px]" />
      </div>

      <div className="relative h-full flex flex-col z-10">
        {/* Logo Section */}
        <div className="p-6 mb-4">
          <div
            className={`flex items-center gap-3 transition-all duration-500 ${isCollapsed ? "justify-center" : ""}`}
          >
            <div className="relative group" onClick={toggleSidebar}>
              <div className="absolute inset-0 bg-sidebar-primary rounded-xl blur-md group-hover:blur-lg transition-all duration-300 opacity-50" />
              <div className="relative w-11 h-11 bg-sidebar-primary rounded-xl flex items-center justify-center border border-sidebar-primary-foreground/20 shadow-xl cursor-pointer text-sidebar-primary-foreground">
                <GraduationCap size={24} />
              </div>
            </div>
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight leading-none bg-gradient-to-l from-sidebar-foreground to-sidebar-foreground/60 bg-clip-text text-transparent">
                  نظام الطلاب
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Toggle Button - يستخدم ألوان الـ Primary ليكون واضحاً */}
        <button
          onClick={toggleSidebar}
          className="absolute -left-3 top-24 w-7 h-7 bg-sidebar-primary text-sidebar-primary-foreground rounded-full flex items-center justify-center border-2 border-sidebar hover:opacity-90 transition-all cursor-pointer shadow-lg z-20"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        {/* Search Bar - يستخدم ألوان الـ Input و الـ Muted */}
        {!isCollapsed && (
          <div className="px-6 mb-8">
            <div className="relative group">
              <Search
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sidebar-foreground/40 group-focus-within:text-sidebar-primary transition-colors"
                size={16}
              />
              <input
                type="text"
                placeholder="بحث..."
                className="w-full bg-sidebar-accent/50 border border-sidebar-border rounded-xl py-2.5 pr-10 pl-4 text-sm focus:outline-none focus:border-sidebar-primary/50 focus:bg-sidebar-accent transition-all placeholder:text-sidebar-foreground/30 text-sidebar-foreground"
              />
            </div>
          </div>
        )}

        {/* Navigation Section */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden py-2 space-y-1 custom-scrollbar">
          {!isCollapsed && (
            <p className="px-8 text-[11px] font-bold text-sidebar-foreground/40 uppercase tracking-widest mb-3">
              القائمة الرئيسية
            </p>
          )}
          {allMenuItems.map((item) => (
            <SidebarLink
              key={item.href}
              {...item}
              isCollapsed={isCollapsed}
              isActive={pathname === item.href}
            />
          ))}

          {!isCollapsed && (
            <p className="px-8 text-[11px] font-bold text-sidebar-foreground/40 uppercase tracking-widest mt-8 mb-3">
              أدوات النظام
            </p>
          )}
        </div>

        {/* User Profile / Footer Section */}
        <div className="p-4 mt-auto">
          <div
            className={`flex items-center gap-3 p-3 rounded-2xl bg-sidebar-accent/50 border border-sidebar-border transition-all duration-300 ${isCollapsed ? "justify-center px-2" : ""}`}
          >
            <div className="w-10 h-10 rounded-xl bg-sidebar-primary/10 flex items-center justify-center border border-sidebar-border shrink-0 text-sidebar-foreground/60">
              <CircleUser size={24} />
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate text-sidebar-foreground">
                  {"مستخدم"}
                </p>
                <p className="text-xs text-sidebar-foreground/50 truncate">
                  مسؤول النظام
                </p>
              </div>
            )}
            {!isCollapsed && (
              <button className="p-2 text-sidebar-foreground/40 hover:text-destructive transition-colors">
                <LogOut size={18} />
              </button>
            )}
          </div>

          {!isCollapsed && (
            <div className="flex justify-between items-center mt-4 px-2">
              <span className="text-[10px] text-sidebar-foreground/30 font-medium uppercase">
                MTT © 2026
              </span>
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] text-sidebar-foreground/30">
                  نشط
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: var(--sidebar-border);
          border-radius: 10px;
        }
      `}</style>
    </aside>
  );
};


export default Sidebar;