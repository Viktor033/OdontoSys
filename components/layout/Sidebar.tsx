"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLang } from "../lang-provider";
import { useAuth } from "../auth-provider";
import { loadClinicBranding, DEFAULT_CLINIC_BRANDING, ClinicBranding } from "../config/ConfigPage";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  ActivitySquare,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  X,
  PieChart,
  ShieldCheck,
} from "lucide-react";

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (value: boolean) => void;
}

export default function Sidebar({
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLang();
  const { role, profile } = useAuth();
  const [branding, setBranding] = useState<ClinicBranding>(DEFAULT_CLINIC_BRANDING);

  useEffect(() => {
    setBranding(loadClinicBranding());
    const onUpdate = () => setBranding(loadClinicBranding());
    window.addEventListener("odontosys-branding-updated", onUpdate);
    return () => window.removeEventListener("odontosys-branding-updated", onUpdate);
  }, []);

  // Cada rol tiene su propio menú específico sin pisarse
  const allClinicalItems = [
    { icon: LayoutDashboard, label: t("nav.dashboard"), href: "/", roles: ["admin"] },
    { icon: CalendarDays, label: "Agenda y Cobros", href: "/agenda", roles: ["secretaria"] },
    { icon: Users, label: t("nav.patients"), href: "/pacientes", roles: ["admin", "secretaria"] },
    { icon: ActivitySquare, label: t("nav.odontogram"), href: "/odontograma", roles: ["admin"] },
    { icon: FileText, label: t("nav.history"), href: "/historiales", roles: ["admin"] },
  ];

  const allManagementItems = [
    {
      icon: PieChart,
      label: role === "contador" ? "Facturación y Métricas" : t("nav.metrics"),
      href: "/metricas",
      roles: ["contador"],
    },
    {
      icon: ShieldCheck,
      label: role === "contador" ? "Aranceles y Convenios" : "Staff e Inventario",
      href: "/admin",
      roles: ["admin", "contador"],
    },
    { icon: Settings, label: t("nav.config"), href: "/config", roles: ["admin"] },
  ];

  const menuItems = allClinicalItems.filter(item => item.roles.includes(role));
  const adminItems = allManagementItems.filter(item => item.roles.includes(role));

  const handleNavClick = () => {
    setIsMobileOpen(false);
    setIsCollapsed(true);
  };

  const NavItem = ({ icon: Icon, label, href }: { icon: any; label: string; href: string }) => {
    const isActive = pathname === href || (pathname.startsWith(href) && href !== "/");

    return (
      <Link
        href={href}
        onClick={handleNavClick}
        className={`
          flex items-center gap-3 px-3 py-2.5 rounded-[10px] mx-2 mb-1
          transition-all duration-200 group relative
          ${
            isActive
              ? "bg-[#1B4F8A] text-white shadow-md shadow-blue-900/20"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[#1B4F8A] dark:hover:text-blue-400"
          }
          ${isCollapsed ? "justify-center px-0" : ""}
        `}
        title={isCollapsed ? label : ""}
      >
        <Icon
          size={20}
          className={`shrink-0 ${
            isActive ? "text-white" : "text-slate-500 group-hover:text-[#1B4F8A] dark:group-hover:text-blue-400"
          }`}
        />
        {!isCollapsed && <span className="font-medium text-sm whitespace-nowrap">{label}</span>}
      </Link>
    );
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-slate-900/50 z-40 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside
        className={`
          fixed md:static inset-y-0 left-0 z-50
          flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800
          transition-all duration-200 ease-in-out shadow-sm
          ${isCollapsed ? "w-[72px]" : "w-[260px]"}
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Header / Logo */}
        <div
          className={`flex items-center h-16 border-b border-slate-100 dark:border-slate-800 shrink-0 ${
            isCollapsed ? "justify-center px-2" : "justify-between px-4"
          }`}
        >
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="flex items-center gap-3 overflow-hidden cursor-pointer"
            title={isCollapsed ? "Expandir menú" : "Colapsar menú"}
          >
            {branding.logoDataUrl ? (
              <img
                src={branding.logoDataUrl}
                alt="Logo"
                className="w-8 h-8 rounded-lg object-cover shrink-0 border border-slate-200 dark:border-slate-700"
              />
            ) : (
              <div className="w-8 h-8 rounded-lg bg-[#1B4F8A] flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-lg">O</span>
              </div>
            )}
            {!isCollapsed && (
              <span className="font-bold text-[#1B4F8A] dark:text-blue-400 text-base truncate tracking-tight">
                {branding.clinicName || "OdontoSys"}
              </span>
            )}
          </button>
          {!isCollapsed && (
            <button
              className="md:hidden text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              onClick={() => setIsMobileOpen(false)}
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* User Profile Info */}
        <div
          className={`p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 overflow-hidden transition-all duration-200 ${
            isCollapsed ? "justify-center px-2" : ""
          }`}
        >
          {role === "admin" && branding.ownerPhotoDataUrl ? (
            <img
              src={branding.ownerPhotoDataUrl}
              alt={branding.ownerName}
              className="w-10 h-10 rounded-full object-cover shrink-0 border border-slate-200 dark:border-slate-700"
            />
          ) : (
            <div
              className={`w-10 h-10 rounded-full ${profile.badgeColor} text-white flex items-center justify-center font-semibold shrink-0`}
            >
              {profile.initials}
            </div>
          )}
          {!isCollapsed && (
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                {role === "admin" ? branding.ownerName || profile.name : profile.name}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {profile.title}
              </span>
            </div>
          )}
        </div>

        {/* Navigation Filtrada por Rol */}
        <div className="flex-1 overflow-y-auto py-4 scrollbar-hide flex flex-col gap-6">
          {menuItems.length > 0 && (
            <div className="flex flex-col">
              {!isCollapsed && (
                <span className="px-5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  {role === "secretaria" ? "Recepción y Turnos" : "Clínica"}
                </span>
              )}
              {menuItems.map((item, idx) => (
                <NavItem key={idx} {...item} />
              ))}
            </div>
          )}

          {adminItems.length > 0 && (
            <div className="flex flex-col">
              {!isCollapsed && (
                <span className="px-5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  {role === "contador" ? "Área Contable" : "Administración"}
                </span>
              )}
              {adminItems.map((item, idx) => (
                <NavItem key={idx} {...item} />
              ))}
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2 shrink-0">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={`hidden md:flex items-center gap-3 px-3 py-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 rounded-[10px] hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors w-full cursor-pointer ${
              isCollapsed ? "justify-center px-0" : ""
            }`}
            title={isCollapsed ? "Expandir barra" : "Colapsar barra"}
          >
            <ChevronLeft
              size={20}
              className={`shrink-0 transition-transform duration-300 ${isCollapsed ? "rotate-180" : ""}`}
            />
            {!isCollapsed && <span className="font-medium text-sm">Colapsar</span>}
          </button>

          <button
            onClick={() => {
              setIsMobileOpen(false);
              router.push("/login");
            }}
            className={`flex items-center gap-3 px-3 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-[10px] transition-colors w-full cursor-pointer ${
              isCollapsed ? "justify-center" : ""
            }`}
          >
            <LogOut size={20} className="shrink-0" />
            {!isCollapsed && <span className="font-medium text-sm">Cambiar Rol / Salir</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
