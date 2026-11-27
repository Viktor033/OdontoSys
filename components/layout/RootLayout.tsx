"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ShieldAlert, ArrowRight } from "lucide-react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import MainContent from "./MainContent";
import { ThemeProvider } from "../theme-provider";
import { LanguageProvider } from "../lang-provider";
import { AuthProvider, useAuth } from "../auth-provider";

function RoleGuardedContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { profile, canAccessRoute } = useAuth();

  const allowed = canAccessRoute(pathname);

  if (!allowed) {
    return (
      <div className="flex flex-col items-center justify-center h-full max-w-md mx-auto text-center p-6">
        <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 text-[#E74C3C] flex items-center justify-center mb-4">
          <ShieldAlert size={34} />
        </div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
          Acceso Restringido para el Rol {profile.title}
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          Para evitar que los roles se pisen, esta sección no forma parte de los permisos de{" "}
          <strong>{profile.name}</strong>.
        </p>
        <button
          onClick={() => router.push(profile.defaultRoute)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#1B4F8A] hover:bg-blue-800 text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
        >
          Ir a mi Panel Principal <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  return <>{children}</>;
}

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && window.innerWidth < 1024) {
        setIsSidebarCollapsed(true);
      } else if (window.innerWidth >= 1024) {
        setIsSidebarCollapsed(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <div className="flex h-screen w-full bg-slate-50 dark:bg-slate-950 overflow-hidden font-sans text-slate-800 dark:text-slate-200 print:block print:h-auto print:bg-white print:text-black print:overflow-visible">
            <Sidebar
              isCollapsed={isSidebarCollapsed}
              setIsCollapsed={setIsSidebarCollapsed}
              isMobileOpen={isMobileMenuOpen}
              setIsMobileOpen={setIsMobileMenuOpen}
            />
            <div className="flex flex-col flex-1 min-w-0 print:block print:bg-white">
              <Topbar onMenuClick={() => setIsMobileMenuOpen(true)} />
              <MainContent>
                <RoleGuardedContent>{children}</RoleGuardedContent>
              </MainContent>
            </div>
          </div>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
