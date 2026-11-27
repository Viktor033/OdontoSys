"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

export type ColorTheme = "blue" | "white" | "pink" | "black" | "green";

interface ThemeContextType {
  theme: ColorTheme;
  setTheme: (t: ColorTheme) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "blue",
  setTheme: () => {},
});

// CSS variable maps for each theme — these override Tailwind v4's built-in tokens at runtime
const THEME_VARS: Record<ColorTheme, Record<string, string>> = {
  blue: {
    "--color-slate-50":  "#F4F7FE",
    "--color-slate-100": "#E0E5F2",
    "--color-slate-200": "#A3AED0",
    "--color-slate-300": "#8F9BBA",
    "--color-slate-400": "#707EAE",
    "--color-slate-500": "#2B3674",
    "--color-slate-600": "#1B2A5E",
    "--color-slate-700": "#15224D",
    "--color-slate-800": "#111C44",
    "--color-slate-900": "#0B1437",
    "--color-slate-950": "#050B20",
    // Accents
    "--accent-primary":  "#2E86C1",
    "--accent-sidebar":  "#1B4F8A",
  },
  white: {
    "--color-slate-50":  "#f8fafc",
    "--color-slate-100": "#f1f5f9",
    "--color-slate-200": "#e2e8f0",
    "--color-slate-300": "#cbd5e1",
    "--color-slate-400": "#94a3b8",
    "--color-slate-500": "#64748b",
    "--color-slate-600": "#475569",
    "--color-slate-700": "#334155",
    "--color-slate-800": "#1e293b",
    "--color-slate-900": "#0f172a",
    "--color-slate-950": "#020617",
    "--accent-primary":  "#2E86C1",
    "--accent-sidebar":  "#1B4F8A",
  },
  // Rosa — paleta construida alrededor del tono exacto #EA899A
  pink: {
    "--color-slate-50":  "#fdf3f5",   // casi blanco rosado
    "--color-slate-100": "#fae8ec",   // muy claro
    "--color-slate-200": "#f5c8d0",   // rosa suave
    "--color-slate-300": "#f0adb9",   // rosa medio-claro
    "--color-slate-400": "#EA899A",   // ← EL TONO EXACTO del usuario
    "--color-slate-500": "#c4627a",   // más saturado
    "--color-slate-600": "#9a3f56",   // profundo
    "--color-slate-700": "#6b2438",   // oscuro
    "--color-slate-800": "#3d1220",   // fondo cards
    "--color-slate-900": "#221318",   // fondo principal
    "--color-slate-950": "#130a0d",   // casi negro rosado
    "--accent-primary":  "#EA899A",
    "--accent-sidebar":  "#c4627a",
  },
  // Deep forest green
  green: {
    "--color-slate-50":  "#f0fdf4",
    "--color-slate-100": "#dcfce7",
    "--color-slate-200": "#86efac",
    "--color-slate-300": "#4ade80",
    "--color-slate-400": "#22c55e",
    "--color-slate-500": "#16a34a",
    "--color-slate-600": "#15803d",
    "--color-slate-700": "#166534",
    "--color-slate-800": "#0f3d22",
    "--color-slate-900": "#082817",
    "--color-slate-950": "#031409",
    "--accent-primary":  "#4ade80",
    "--accent-sidebar":  "#16a34a",
  },
  black: {
    "--color-slate-50":  "#f5f5f5",
    "--color-slate-100": "#e5e5e5",
    "--color-slate-200": "#d4d4d4",
    "--color-slate-300": "#a3a3a3",
    "--color-slate-400": "#737373",
    "--color-slate-500": "#525252",
    "--color-slate-600": "#404040",
    "--color-slate-700": "#262626",
    "--color-slate-800": "#171717",
    "--color-slate-900": "#0a0a0a",
    "--color-slate-950": "#000000",
    "--accent-primary":  "#3b82f6",
    "--accent-sidebar":  "#2563eb",
  },
};

function applyTheme(t: ColorTheme) {
  const root = document.documentElement;
  // Light themes: only white removes the dark class
  if (t === "white") {
    root.classList.remove("dark");
  } else {
    root.classList.add("dark");
  }
  // Apply CSS variable overrides
  const vars = THEME_VARS[t];
  Object.entries(vars).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ColorTheme>("blue");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("color-theme") as ColorTheme | null;
    const initial = stored ?? "blue";
    setThemeState(initial);
    applyTheme(initial);
  }, []);

  const setTheme = (t: ColorTheme) => {
    setThemeState(t);
    localStorage.setItem("color-theme", t);
    applyTheme(t);
  };

  if (!mounted) return <div className="invisible">{children}</div>;

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
