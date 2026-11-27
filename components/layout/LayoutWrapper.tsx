"use client";

import React from "react";
import { usePathname } from "next/navigation";
import AppLayout from "./RootLayout";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Si la ruta es /login, no envolvemos con el Sidebar/Header
  if (pathname === "/login") {
    return <>{children}</>;
  }

  // Para el resto de la app, usamos el layout principal
  return <AppLayout>{children}</AppLayout>;
}
