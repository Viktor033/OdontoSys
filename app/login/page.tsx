"use client";

import React, { useState } from "react";
import { ActivitySquare, Lock, Mail, ArrowRight, ShieldCheck, CalendarDays, PieChart, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { ROLE_PROFILES, UserRole, saveStoredRole } from "../../components/auth-provider";

export default function LoginPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<UserRole>("admin");
  const [email, setEmail] = useState(ROLE_PROFILES.admin.email);
  const [password, setPassword] = useState(ROLE_PROFILES.admin.password);
  const [isLoading, setIsLoading] = useState(false);

  const roleCards: {
    role: UserRole;
    label: string;
    subtitle: string;
    icon: any;
    color: string;
    modules: string[];
  }[] = [
    {
      role: "admin",
      label: "Admin / Odontólogo",
      subtitle: "Dr. Ricardo Pérez",
      icon: ShieldCheck,
      color: "bg-[#1B4F8A]",
      modules: [
        "Dashboard Clínico General",
        "Odontograma Interactivo + Historiales",
        "Gestión de Equipo Médico e Inventario",
        "Configuración del Sistema",
      ],
    },
    {
      role: "secretaria",
      label: "Secretaria",
      subtitle: "Laura Sánchez",
      icon: CalendarDays,
      color: "bg-[#27AE60]",
      modules: [
        "Agenda Semanal (Asistió / Confirmó / Canceló)",
        "Cobro de Turnos (Completo o Cuotas)",
        "Directorio y Alta de Pacientes",
        "Presupuestos y WhatsApp a Pacientes",
      ],
    },
    {
      role: "contador",
      label: "Contador",
      subtitle: "Cr. Esteban Morales",
      icon: PieChart,
      color: "bg-amber-600",
      modules: [
        "Métricas y Facturación Mensual Real",
        "Auditoría de Cuotas y Saldos por Cobrar",
        "Nomenclador de Aranceles y Obras Sociales",
        "Reportes Contables (Sin acceso clínico)",
      ],
    },
  ];

  const handleSelectRole = (role: UserRole) => {
    setSelectedRole(role);
    setEmail(ROLE_PROFILES[role].email);
    setPassword(ROLE_PROFILES[role].password);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Determinar rol si escribió el email manualmente
    let finalRole: UserRole = selectedRole;
    if (email.toLowerCase().includes("secretaria") || email.toLowerCase().includes("recepcion")) {
      finalRole = "secretaria";
    } else if (email.toLowerCase().includes("contador") || email.toLowerCase().includes("finanzas")) {
      finalRole = "contador";
    } else if (email.toLowerCase().includes("admin") || email.toLowerCase().includes("ricardo")) {
      finalRole = "admin";
    }

    saveStoredRole(finalRole);

    setTimeout(() => {
      setIsLoading(false);
      router.push(ROLE_PROFILES[finalRole].defaultRoute);
    }, 600);
  };

  const activeProfile = ROLE_PROFILES[selectedRole];

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950">
      {/* LEFT SIDE - BRANDING & ROLE EXPLANATION */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-[#1B4F8A] via-[#2E86C1] to-[#27AE60] relative overflow-hidden items-center justify-center p-12">
        <div className="relative z-10 text-white max-w-lg">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md border border-white/30 shadow-xl">
              <ActivitySquare size={44} className="text-white" />
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight">
              Odonto<span className="text-emerald-300">Sys</span>
            </h1>
          </div>

          <h2 className="text-3xl font-bold mb-4 leading-tight">
            Accesos separados por rol sin pisarse.
          </h2>
          <p className="text-blue-100 text-base mb-8 leading-relaxed opacity-90">
            Cada integrante del consultorio accede únicamente a las herramientas y pantallas de su responsabilidad:
          </p>

          <div className="space-y-3">
            {roleCards.map((rc) => (
              <div
                key={rc.role}
                onClick={() => handleSelectRole(rc.role)}
                className={`p-4 rounded-2xl backdrop-blur-sm border transition-all cursor-pointer ${
                  selectedRole === rc.role
                    ? "bg-white/20 border-white shadow-lg"
                    : "bg-black/20 border-white/10 opacity-80 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-base flex items-center gap-2">
                    <rc.icon size={18} />
                    {rc.label} — {rc.subtitle}
                  </span>
                  {selectedRole === rc.role && (
                    <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950">
                      SELECCIONADO
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-1 text-xs text-blue-50">
                  {rc.modules.map((m, idx) => (
                    <span key={idx} className="flex items-center gap-1 truncate">
                      <CheckCircle2 size={12} className="text-emerald-300 shrink-0" />
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - LOGIN FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative">
        <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Iniciar Sesión por Rol</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
              Seleccioná con cuál de los 3 perfiles querés ingresar al sistema:
            </p>
          </div>

          {/* 3 Role Selector Cards */}
          <div className="grid grid-cols-3 gap-2.5 mb-6">
            {roleCards.map((rc) => {
              const isSelected = selectedRole === rc.role;
              return (
                <button
                  key={rc.role}
                  type="button"
                  onClick={() => handleSelectRole(rc.role)}
                  className={`flex flex-col items-center p-3 rounded-[12px] border text-center transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#2E86C1] bg-blue-50/60 dark:bg-slate-800 shadow-md scale-[1.02]"
                      : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className={`w-11 h-11 rounded-full ${rc.color} text-white flex items-center justify-center mb-2 shadow-sm`}>
                    <rc.icon size={20} />
                  </div>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-tight">
                    {rc.label}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate w-full">
                    {rc.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Permisos del rol elegido */}
          <div className="mb-4 p-3.5 rounded-[12px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
            <div className="font-bold text-slate-800 dark:text-slate-100 mb-1 flex items-center justify-between">
              <span>Permisos exclusivos de {activeProfile.title}:</span>
              <span className="text-[10px] font-mono text-[#2E86C1] dark:text-blue-400">
                Ruta inicial: {activeProfile.defaultRoute}
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{activeProfile.description}</p>
          </div>

          {/* Demo Credentials Box (Visible on screen for testing) */}
          <div className="mb-5 p-3.5 rounded-[12px] bg-amber-50/80 dark:bg-slate-900 border border-amber-200 dark:border-amber-800/60 text-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-amber-800 dark:text-amber-400 uppercase tracking-wider text-[11px]">
                🔑 Datos de Ingreso Demo (Entorno de Prueba)
              </span>
              <span className="text-[10px] text-amber-700 dark:text-amber-300/80">
                Clic para autocompletar
              </span>
            </div>
            <div className="space-y-1.5">
              {(["admin", "secretaria", "contador"] as UserRole[]).map((r) => {
                const prof = ROLE_PROFILES[r];
                const isCurr = selectedRole === r;
                return (
                  <div
                    key={r}
                    onClick={() => handleSelectRole(r)}
                    className={`flex items-center justify-between px-2.5 py-1.5 rounded-[8px] cursor-pointer transition-colors ${
                      isCurr
                        ? "bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-700 font-semibold"
                        : "hover:bg-white/60 dark:hover:bg-slate-800/50"
                    }`}
                  >
                    <span className="text-slate-700 dark:text-slate-200 capitalize w-20 font-bold">
                      {r}:
                    </span>
                    <span className="font-mono text-slate-800 dark:text-slate-200">
                      {prof.email}
                    </span>
                    <span className="font-mono text-[#1B4F8A] dark:text-blue-400 font-bold">
                      {prof.password}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-2 italic">
              * Versión de demostración: los cambios realizados en la sesión son de prueba y no se conservan de forma permanente.
            </p>
          </div>

          {/* Standard Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                Correo Electrónico del Rol
              </label>
              <div className="relative">
                <Mail size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-[10px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#2E86C1]/20 focus:border-[#2E86C1] outline-none transition-all text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                Contraseña (Visible para Demo)
              </label>
              <div className="relative">
                <Lock size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-[10px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#2E86C1]/20 focus:border-[#2E86C1] outline-none transition-all text-sm font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-[10px] text-sm font-bold text-white transition-all shadow-lg flex items-center justify-center gap-2 mt-2 bg-gradient-to-r from-[#1B4F8A] to-[#2E86C1] hover:from-blue-800 hover:to-[#1B4F8A] cursor-pointer"
            >
              {isLoading ? (
                "Ingresando al perfil..."
              ) : (
                <>
                  Ingresar como {activeProfile.title.split("/")[0]} <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
