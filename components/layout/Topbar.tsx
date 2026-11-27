"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Bell,
  Menu,
  ChevronDown,
  ShieldCheck,
  CalendarDays,
  PieChart,
  LogOut,
  Check,
  AlertTriangle,
  CreditCard,
  Clock,
  Trash2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import ThemePicker from "./ThemePicker";
import LanguagePicker from "./LanguagePicker";
import { useLang } from "../lang-provider";
import { useAuth, ROLE_PROFILES, UserRole } from "../auth-provider";
import { loadClinicBranding, DEFAULT_CLINIC_BRANDING, ClinicBranding } from "../config/ConfigPage";

interface NotificationItem {
  id: number;
  title: string;
  desc: string;
  time: string;
  type: "turno" | "pago" | "stock" | "urgente";
  read: boolean;
  href: string;
  roles: UserRole[];
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 1,
    title: "Turno confirmado por WhatsApp",
    desc: "Ana Silva confirmó su asistencia para las 10:00 hs.",
    time: "Hace 10 min",
    type: "turno",
    read: false,
    href: "/agenda",
    roles: ["admin", "secretaria"],
  },
  {
    id: 2,
    title: "Cuota 2/2 vencida pendiente",
    desc: "María González registra cuota vencida ($ 30.000 - Endodoncia).",
    time: "Hace 35 min",
    type: "pago",
    read: false,
    href: "/pacientes/1",
    roles: ["admin", "secretaria", "contador"],
  },
  {
    id: 3,
    title: "Alerta de Stock Mínimo",
    desc: "Anestesia Carticaína 4% e Implante 4.0x10mm por debajo del mínimo.",
    time: "Hace 1 h",
    type: "stock",
    read: false,
    href: "/admin",
    roles: ["admin"],
  },
  {
    id: 4,
    title: "Cobro de cuota impactado en caja",
    desc: "Carlos Ruiz abonó Cuota 1/3 ($ 100.000 - Recibo R-1041).",
    time: "Hace 2 h",
    type: "pago",
    read: false,
    href: "/metricas",
    roles: ["contador", "admin"],
  },
];

interface TopbarProps {
  onMenuClick: () => void;
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const { t } = useLang();
  const router = useRouter();
  const { role, profile, setRole } = useAuth();
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [branding, setBranding] = useState<ClinicBranding>(DEFAULT_CLINIC_BRANDING);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setBranding(loadClinicBranding());
    const onUpdate = () => setBranding(loadClinicBranding());
    window.addEventListener("odontosys-branding-updated", onUpdate);
    return () => window.removeEventListener("odontosys-branding-updated", onUpdate);
  }, []);

  // Close role menu on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setRoleMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const roleNotifications = notifications.filter(n => n.roles.includes(role));
  const unreadCount = roleNotifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => (n.roles.includes(role) ? { ...n, read: true } : n)));
  };

  const handleNotificationClick = (item: NotificationItem) => {
    setNotifications(prev => prev.map(n => (n.id === item.id ? { ...n, read: true } : n)));
    setNotifOpen(false);
    router.push(item.href);
  };

  const removeNotification = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleSwitchRole = (newRole: UserRole) => {
    setRole(newRole);
    setRoleMenuOpen(false);
    router.push(ROLE_PROFILES[newRole].defaultRoute);
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 lg:px-6 shrink-0 shadow-sm z-30 relative transition-colors">
      {/* Left side */}
      <div className="flex items-center gap-4 flex-1">
        <button
          className="md:hidden text-slate-600 dark:text-slate-400 hover:text-[#1B4F8A] dark:hover:text-blue-400 transition-colors"
          onClick={onMenuClick}
        >
          <Menu size={24} />
        </button>

        {/* Breadcrumb + Role Badge */}
        <div className="hidden md:flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="hover:text-[#1B4F8A] dark:hover:text-blue-400 cursor-pointer transition-colors">
            {t("topbar.system")}
          </span>
          <span>/</span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold text-white bg-[#1B4F8A]">
            Rol: {profile.title}
          </span>
        </div>
      </div>

      {/* Center - Search */}
      <div className="flex-1 max-w-md hidden lg:block px-4">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-slate-400 dark:text-slate-500 group-focus-within:text-[#2E86C1] transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[12px] text-sm placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] transition-all bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-900"
            placeholder={t("topbar.search")}
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3 lg:gap-4 flex-1 justify-end">
        <ThemePicker />
        <LanguagePicker />

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setRoleMenuOpen(false);
              setNotifOpen(prev => !prev);
            }}
            className="relative p-2 text-slate-500 dark:text-slate-400 hover:text-[#1B4F8A] dark:hover:text-blue-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title="Notificaciones"
          >
            <Bell size={20} className="pointer-events-none" />
            {unreadCount > 0 && (
              <span className="pointer-events-none absolute top-0.5 right-0.5 w-4 h-4 bg-[#E74C3C] text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <>
              <div
                className="fixed inset-0 z-[9998]"
                onClick={() => setNotifOpen(false)}
              />
              <div
                onClick={(e) => e.stopPropagation()}
                className="fixed sm:absolute right-4 sm:right-0 top-16 sm:top-full sm:mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-[14px] shadow-2xl z-[9999] overflow-hidden"
              >
                <div className="p-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-800/50">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider">
                      Notificaciones
                    </span>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-red-100 dark:bg-red-900/40 text-[#E74C3C]">
                        {unreadCount} nuevas
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllAsRead}
                      className="text-[11px] font-semibold text-[#2E86C1] dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Check size={12} /> Marcar leídas
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                  {roleNotifications.length > 0 ? (
                    roleNotifications.map((item) => {
                      const Icon =
                        item.type === "pago"
                          ? CreditCard
                          : item.type === "stock"
                          ? AlertTriangle
                          : Clock;
                      const iconStyle =
                        item.type === "pago"
                          ? "bg-green-100 dark:bg-green-900/30 text-[#27AE60]"
                          : item.type === "stock"
                          ? "bg-amber-100 dark:bg-amber-900/30 text-amber-500"
                          : "bg-blue-100 dark:bg-blue-900/30 text-[#2E86C1]";

                      return (
                        <div
                          key={item.id}
                          onClick={() => handleNotificationClick(item)}
                          className={`p-3.5 flex items-start gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer ${
                            !item.read ? "bg-blue-50/30 dark:bg-slate-800/30" : ""
                          }`}
                        >
                          <div className={`p-2 rounded-[8px] shrink-0 mt-0.5 ${iconStyle}`}>
                            <Icon size={15} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                                {item.title}
                              </p>
                              {!item.read && (
                                <span className="w-2 h-2 rounded-full bg-[#2E86C1] shrink-0"></span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                              {item.desc}
                            </p>
                            <span className="text-[10px] text-slate-400 mt-1 block">{item.time}</span>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => removeNotification(item.id, e)}
                            className="text-slate-400 hover:text-red-500 p-1 transition-colors cursor-pointer"
                            title="Descartar"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      );
                    })
                  ) : (
                    <div className="p-6 text-center text-xs text-slate-400">
                      No tenés notificaciones pendientes para tu rol.
                    </div>
                  )}
                </div>

                {role === "admin" && (
                  <div className="p-2.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/30 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        router.push("/config");
                      }}
                      className="text-xs font-semibold text-[#1B4F8A] dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      Configurar preferencias de notificaciones →
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 hidden sm:block mx-1"></div>

        {/* Role & Profile Switcher Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setRoleMenuOpen(o => !o)}
            className="flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 px-2 py-1 rounded-[12px] transition-colors cursor-pointer border border-slate-200 dark:border-slate-800"
          >
            {role === "admin" && branding.ownerPhotoDataUrl ? (
              <img
                src={branding.ownerPhotoDataUrl}
                alt={branding.ownerName}
                className="w-8 h-8 rounded-full object-cover shrink-0 border border-slate-200 dark:border-slate-700"
              />
            ) : (
              <div className={`w-8 h-8 rounded-full ${profile.badgeColor} text-white flex items-center justify-center font-bold text-xs`}>
                {profile.initials}
              </div>
            )}
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-none">
                {role === "admin" ? branding.ownerName || profile.name : profile.name}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                {role.toUpperCase()}
              </span>
            </div>
            <ChevronDown size={15} className="text-slate-400 dark:text-slate-500" />
          </button>

          {roleMenuOpen && (
            <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[14px] shadow-2xl z-[250] overflow-hidden animate-in fade-in duration-150">
              <div className="p-3 border-b border-slate-100 dark:border-slate-800">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Cambiar Rol Activo
                </p>
              </div>

              <div className="p-1.5 space-y-1">
                {(["admin", "secretaria", "contador"] as UserRole[]).map((r) => {
                  const p = ROLE_PROFILES[r];
                  const active = role === r;
                  const Icon = r === "admin" ? ShieldCheck : r === "secretaria" ? CalendarDays : PieChart;
                  return (
                    <button
                      key={r}
                      onClick={() => handleSwitchRole(r)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-[10px] text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-blue-50 dark:bg-slate-800 text-[#1B4F8A] dark:text-blue-400"
                          : "hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full ${p.badgeColor} text-white flex items-center justify-center shrink-0`}>
                        <Icon size={15} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold truncate">{p.name}</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{p.title}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="p-1.5 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => {
                    setRoleMenuOpen(false);
                    router.push("/login");
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-[8px] text-xs font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer"
                >
                  <LogOut size={14} /> Ir a Pantalla de Login
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
