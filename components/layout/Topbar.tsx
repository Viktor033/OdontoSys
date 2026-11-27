"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, Bell, Menu, ChevronDown, ShieldCheck, CalendarDays, PieChart, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import ThemePicker from "./ThemePicker";
import LanguagePicker from "./LanguagePicker";
import { useLang } from "../lang-provider";
import { useAuth, ROLE_PROFILES, UserRole } from "../auth-provider";

interface TopbarProps {
  onMenuClick: () => void;
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const { t } = useLang();
  const router = useRouter();
  const { role, profile, setRole } = useAuth();
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setRoleMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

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

        <button className="relative text-slate-500 dark:text-slate-400 hover:text-[#1B4F8A] dark:hover:text-blue-400 transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#E74C3C] text-white text-[10px] font-bold flex items-center justify-center rounded-full">
            3
          </span>
        </button>

        <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 hidden sm:block mx-1"></div>

        {/* Role & Profile Switcher Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setRoleMenuOpen(o => !o)}
            className="flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 px-2 py-1 rounded-[12px] transition-colors cursor-pointer border border-slate-200 dark:border-slate-800"
          >
            <div className={`w-8 h-8 rounded-full ${profile.badgeColor} text-white flex items-center justify-center font-bold text-xs`}>
              {profile.initials}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-none">
                {profile.name}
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
