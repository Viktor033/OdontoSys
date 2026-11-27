"use client";

import React, { useState, useRef, useEffect } from "react";
import { Palette, Check } from "lucide-react";
import { useTheme, ColorTheme } from "../theme-provider";

const THEMES: { id: ColorTheme; label: string; dot: string; ring: string }[] = [
  { id: "blue",  label: "Azul Noche",    dot: "bg-gradient-to-br from-blue-500 to-[#050B20]",    ring: "ring-blue-500"    },
  { id: "white", label: "Blanco",        dot: "bg-gradient-to-br from-slate-100 to-slate-300",   ring: "ring-slate-400"   },
  { id: "pink",  label: "Rosa Pastel",   dot: "bg-gradient-to-br from-pink-300 to-rose-800",     ring: "ring-pink-400"    },
  { id: "green", label: "Verde Bosque",  dot: "bg-gradient-to-br from-green-400 to-[#031409]",   ring: "ring-green-500"   },
  { id: "black", label: "Negro Puro",    dot: "bg-gradient-to-br from-zinc-600 to-black",        ring: "ring-zinc-500"    },
];

export default function ThemePicker() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handle = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  const current = THEMES.find(t => t.id === theme) ?? THEMES[0];

  return (
    <div className="relative" ref={ref}>
      {/* Trigger button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-[#1B4F8A] dark:hover:text-blue-400 transition-colors"
        title="Cambiar tema de color"
      >
        <Palette size={20} />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[14px] shadow-2xl shadow-black/30 z-[200] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="p-3 border-b border-slate-100 dark:border-slate-800">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Tema de Color</p>
          </div>

          <div className="p-2 space-y-1">
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => { setTheme(t.id); setOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[10px] transition-all group
                  ${theme === t.id
                    ? "bg-slate-100 dark:bg-slate-800"
                    : "hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  }`}
              >
                {/* Color swatch */}
                <div className={`w-7 h-7 rounded-full ${t.dot} ring-2 ${t.ring} ring-offset-1 ring-offset-white dark:ring-offset-slate-900 shadow-md shrink-0`}></div>
                {/* Label */}
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300 flex-1 text-left">
                  {t.label}
                </span>
                {/* Active checkmark */}
                {theme === t.id && (
                  <Check size={15} className="text-[#2E86C1] dark:text-blue-400 shrink-0" />
                )}
              </button>
            ))}
          </div>

          <div className="p-3 border-t border-slate-100 dark:border-slate-800">
            <p className="text-[10px] text-slate-400 dark:text-slate-500 text-center">Se guarda automáticamente</p>
          </div>
        </div>
      )}
    </div>
  );
}
