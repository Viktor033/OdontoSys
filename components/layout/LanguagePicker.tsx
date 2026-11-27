"use client";

import React, { useState, useRef, useEffect } from "react";
import { Globe, Check } from "lucide-react";
import { useLang, Lang } from "../lang-provider";

const LANGS: { id: Lang; label: string; flag: string; native: string }[] = [
  { id: "es", label: "Español",    flag: "🇦🇷", native: "ES" },
  { id: "en", label: "English",   flag: "🇺🇸", native: "EN" },
  { id: "pt", label: "Português", flag: "🇧🇷", native: "PT" },
];

export default function LanguagePicker() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  const current = LANGS.find(l => l.id === lang) ?? LANGS[0];

  return (
    <div className="relative" ref={ref}>
      {/* Trigger */}
      <button
        onClick={() => setOpen(o => !o)}
        className="hidden sm:flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-[#1B4F8A] dark:hover:text-blue-400 transition-colors px-2 py-1 rounded-[8px] hover:bg-slate-100 dark:hover:bg-slate-800"
        title="Cambiar idioma"
      >
        <Globe size={18} />
        <span className="font-semibold">{current.native}</span>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[14px] shadow-2xl shadow-black/30 z-[200] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="p-3 border-b border-slate-100 dark:border-slate-800">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Idioma / Language</p>
          </div>

          <div className="p-2 space-y-1">
            {LANGS.map((l) => (
              <button
                key={l.id}
                onClick={() => { setLang(l.id); setOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[10px] transition-all
                  ${lang === l.id
                    ? "bg-slate-100 dark:bg-slate-800"
                    : "hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  }`}
              >
                {/* Flag */}
                <span className="text-xl leading-none">{l.flag}</span>
                {/* Labels */}
                <div className="flex-1 text-left">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{l.label}</p>
                </div>
                {/* Active check */}
                {lang === l.id && (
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
