"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type UserRole = "admin" | "secretaria" | "contador";

export interface RoleProfile {
  role: UserRole;
  name: string;
  title: string;
  email: string;
  password: string;
  initials: string;
  badgeColor: string;
  defaultRoute: string;
  allowedRoutes: string[];
  description: string;
}

export const ROLE_PROFILES: Record<UserRole, RoleProfile> = {
  admin: {
    role: "admin",
    name: "Dr. Ricardo Pérez",
    title: "Administrador / Director Médico",
    email: "admin@odontosys.com",
    password: "Admin2026!",
    initials: "RP",
    badgeColor: "bg-[#1B4F8A]",
    defaultRoute: "/",
    allowedRoutes: ["/", "/odontograma", "/historiales", "/pacientes", "/admin", "/config"],
    description:
      "Atención clínica (Odontograma e Historiales), Gestión de Equipo Médico, Inventario de Insumos y Configuración del Sistema.",
  },
  secretaria: {
    role: "secretaria",
    name: "Laura Sánchez",
    title: "Secretaría y Recepción",
    email: "secretaria@odontosys.com",
    password: "Secretaria2026!",
    initials: "LS",
    badgeColor: "bg-[#27AE60]",
    defaultRoute: "/agenda",
    allowedRoutes: ["/agenda", "/pacientes"],
    description:
      "Recepción de pacientes, Agenda Semanal (asistencia, confirmación, cancelación), cobro en ventanilla y alta de pacientes.",
  },
  contador: {
    role: "contador",
    name: "Cr. Esteban Morales",
    title: "Contador y Finanzas",
    email: "contador@odontosys.com",
    password: "Contador2026!",
    initials: "EM",
    badgeColor: "bg-amber-600",
    defaultRoute: "/metricas",
    allowedRoutes: ["/metricas", "/admin"],
    description:
      "Facturación mensual real, control de saldos en cuotas, reportes contables y nomenclador de aranceles/obras sociales.",
  },
};

const STORAGE_ROLE_KEY = "odontosys_active_role_v1";

interface AuthContextType {
  role: UserRole;
  profile: RoleProfile;
  setRole: (role: UserRole) => void;
  canAccessRoute: (pathname: string) => boolean;
}

const AuthContext = createContext<AuthContextType>({
  role: "admin",
  profile: ROLE_PROFILES.admin,
  setRole: () => {},
  canAccessRoute: () => true,
});

export function getStoredRole(): UserRole {
  if (typeof window === "undefined") return "admin";
  const saved = localStorage.getItem(STORAGE_ROLE_KEY) as UserRole | null;
  if (saved && ROLE_PROFILES[saved]) return saved;
  return "admin";
}

export function saveStoredRole(role: UserRole) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_ROLE_KEY, role);
  window.dispatchEvent(new Event("odontosys-role-changed"));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<UserRole>("admin");

  useEffect(() => {
    setRoleState(getStoredRole());
    const onRoleChange = () => setRoleState(getStoredRole());
    window.addEventListener("odontosys-role-changed", onRoleChange);
    return () => window.removeEventListener("odontosys-role-changed", onRoleChange);
  }, []);

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    saveStoredRole(newRole);
  };

  const profile = ROLE_PROFILES[role];

  const canAccessRoute = (pathname: string) => {
    if (pathname === "/login") return true;
    return profile.allowedRoutes.some(route => {
      if (route === "/") return pathname === "/";
      return pathname === route || pathname.startsWith(`${route}/`);
    });
  };

  return (
    <AuthContext.Provider value={{ role, profile, setRole, canAccessRoute }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
