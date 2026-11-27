"use client";
import React, { useState } from "react";
import { Eraser, MousePointer2, Printer, Sparkles, Save, Baby, User, ChevronDown, Search } from "lucide-react";
import { PaintModeStatus, SURFACE_COLORS } from "./types";

const MOCK_PATIENTS = [
  { id: 1, name: "María González",     dni: "28.456.123" },
  { id: 2, name: "Carlos Ruiz",        dni: "32.871.904" },
  { id: 3, name: "Ana Silva",          dni: "41.203.876" },
  { id: 4, name: "Jorge López",        dni: "25.674.321" },
  { id: 5, name: "Laura Torres",       dni: "38.901.245" },
  { id: 6, name: "Pedro Martínez",     dni: "29.345.678" },
];

interface OdontogramToolbarProps {
  paintMode: PaintModeStatus | "eraser" | "selection";
  setPaintMode: (mode: PaintModeStatus | "eraser" | "selection") => void;
  isPediatric: boolean;
  setIsPediatric: (val: boolean) => void;
  onPrint: () => void;
  onSave: () => void;
  selectedPatient: number | null;
  onSelectPatient: (id: number | null) => void;
}

export default function OdontogramToolbar({
  paintMode, setPaintMode, isPediatric, setIsPediatric, onPrint, onSave, selectedPatient, onSelectPatient
}: OdontogramToolbarProps) {
  const [patientOpen, setPatientOpen] = useState(false);
  const [search, setSearch] = useState("");

  const current = MOCK_PATIENTS.find(p => p.id === selectedPatient);
  const filtered = MOCK_PATIENTS.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.dni.includes(search)
  );

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[12px] shadow-sm border border-slate-200 dark:border-slate-800 mb-6 overflow-visible">
      {/* Top row: Patient selector */}
      <div className="px-4 pt-3 pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
        <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider shrink-0">Paciente</span>
        
        <div className="relative flex-1 max-w-xs">
          <button
            onClick={() => setPatientOpen(o => !o)}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[8px] border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm hover:border-[#2E86C1] transition-colors"
          >
            {current ? (
              <span className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#1B4F8A] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  {current.name.split(" ").map(n => n[0]).join("").substring(0, 2)}
                </div>
                <span className="font-medium text-slate-800 dark:text-slate-200 truncate">{current.name}</span>
                <span className="text-slate-400 dark:text-slate-500 text-xs shrink-0">DNI {current.dni}</span>
              </span>
            ) : (
              <span className="text-slate-400 dark:text-slate-500">Seleccionar paciente...</span>
            )}
            <ChevronDown size={16} className={`text-slate-400 shrink-0 transition-transform ${patientOpen ? "rotate-180" : ""}`} />
          </button>

          {patientOpen && (
            <div className="absolute left-0 top-full mt-1 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[12px] shadow-2xl z-[200] overflow-hidden">
              <div className="p-2 border-b border-slate-100 dark:border-slate-800">
                <div className="relative">
                  <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    autoFocus
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Buscar por nombre o DNI..."
                    className="w-full pl-8 pr-3 py-1.5 text-xs rounded-[8px] bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 outline-none focus:border-[#2E86C1]"
                  />
                </div>
              </div>
              <div className="max-h-52 overflow-y-auto p-1">
                {filtered.map(p => (
                  <button
                    key={p.id}
                    onClick={() => { onSelectPatient(p.id); setPatientOpen(false); setSearch(""); }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-left transition-colors
                      ${selectedPatient === p.id ? "bg-blue-50 dark:bg-blue-900/30" : "hover:bg-slate-50 dark:hover:bg-slate-800"}`}
                  >
                    <div className="w-7 h-7 rounded-full bg-[#1B4F8A] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                      {p.name.split(" ").map(n => n[0]).join("").substring(0, 2)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{p.name}</p>
                      <p className="text-xs text-slate-400">DNI {p.dni}</p>
                    </div>
                  </button>
                ))}
                {filtered.length === 0 && (
                  <p className="text-xs text-slate-400 text-center py-4">Sin resultados</p>
                )}
              </div>
              {selectedPatient && (
                <div className="p-2 border-t border-slate-100 dark:border-slate-800">
                  <button onClick={() => { onSelectPatient(null); setPatientOpen(false); }} className="text-xs text-slate-400 hover:text-red-400 transition-colors">
                    Limpiar selección
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {current && (
          <span className="text-xs text-slate-400 dark:text-slate-500 hidden sm:block">
            Odontograma de <strong className="text-slate-600 dark:text-slate-300">{current.name.split(" ")[0]} {current.name.split(" ")[1]}</strong>
          </span>
        )}
      </div>

      {/* Bottom row: Tools */}
      <div className="p-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setPaintMode("selection")}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors ${
              paintMode === "selection" ? "bg-[#1B4F8A] text-white" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            <MousePointer2 size={15} />
            <span>Selección</span>
          </button>

          {/* Estados por cara */}
          <button
            onClick={() => setPaintMode("caries")}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors ${
              paintMode === "caries" ? "bg-red-100 dark:bg-red-900/30 text-[#E74C3C] border border-red-200 dark:border-red-800" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
            }`}
          >
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: SURFACE_COLORS.caries }}></div>
            <span>Caries</span>
          </button>
          <button
            onClick={() => setPaintMode("filled")}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors ${
              paintMode === "filled" ? "bg-blue-100 dark:bg-blue-900/30 text-[#3498DB] border border-blue-200 dark:border-blue-800" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
            }`}
          >
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: SURFACE_COLORS.filled }}></div>
            <span>Obturación</span>
          </button>
          <button
            onClick={() => setPaintMode("cleaning")}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors ${
              paintMode === "cleaning" ? "bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
            }`}
          >
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: SURFACE_COLORS.cleaning }}></div>
            <span>Limpieza</span>
          </button>
          <button
            onClick={() => setPaintMode("fracture")}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors ${
              paintMode === "fracture" ? "bg-orange-100 dark:bg-orange-900/30 text-[#E67E22] border border-orange-200 dark:border-orange-800" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
            }`}
          >
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: SURFACE_COLORS.fracture }}></div>
            <span>Fractura</span>
          </button>
          <button
            onClick={() => setPaintMode("sealant")}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors ${
              paintMode === "sealant" ? "bg-emerald-100 dark:bg-emerald-900/30 text-[#2ECC71] border border-emerald-200 dark:border-emerald-800" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
            }`}
          >
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: SURFACE_COLORS.sealant }}></div>
            <span>Sellante</span>
          </button>

          <div className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-1"></div>

          {/* Estados globales de pieza */}
          <button
            onClick={() => setPaintMode("extraction")}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors ${
              paintMode === "extraction" ? "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
            }`}
          >
            <span className="font-bold text-red-500 text-xs leading-none">X</span>
            <span>Extracción</span>
          </button>
          <button
            onClick={() => setPaintMode("implant")}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors ${
              paintMode === "implant" ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-800" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
            }`}
          >
            <span className="font-bold text-green-500 text-xs leading-none">I</span>
            <span>Implante</span>
          </button>
          <button
            onClick={() => setPaintMode("absent")}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors ${
              paintMode === "absent" ? "bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
            }`}
          >
            <span className="font-bold text-red-500 text-sm leading-none rotate-45 inline-block">+</span>
            <span>Falta</span>
          </button>
          <button
            onClick={() => setPaintMode("crown")}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors ${
              paintMode === "crown" ? "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
            }`}
          >
            <span className="font-bold text-blue-500 text-xs leading-none">C</span>
            <span>Corona</span>
          </button>
          <button
            onClick={() => setPaintMode("endodontics")}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors ${
              paintMode === "endodontics" ? "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-slate-900 dark:bg-slate-200 inline-block"></span>
            <span>Endodoncia</span>
          </button>

          <div className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-1"></div>

          <button
            onClick={() => setPaintMode("eraser")}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors ${
              paintMode === "eraser" ? "bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            <Eraser size={15} />
            <span>Borrador</span>
          </button>
          <button
            onClick={() => setIsPediatric(!isPediatric)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isPediatric ? <User size={15} className="text-[#1B4F8A] dark:text-blue-400" /> : <Baby size={15} className="text-[#2E86C1] dark:text-blue-400" />}
            <span>{isPediatric ? "Adulto" : "Pediátrico"}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onPrint}
            className="flex items-center gap-2 px-3 py-2 rounded-[8px] text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-700"
          >
            <Printer size={16} />
            <span className="hidden sm:inline">Imprimir</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-[8px] text-sm font-medium text-[#1B4F8A] dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors border border-blue-100 dark:border-blue-800">
            <Sparkles size={16} />
            <span className="hidden sm:inline">IA</span>
          </button>
          <button
            onClick={onSave}
            className="flex items-center gap-2 px-4 py-2 rounded-[8px] text-sm font-medium text-white bg-[#27AE60] hover:bg-green-600 transition-colors shadow-sm cursor-pointer"
          >
            <Save size={16} />
            <span>Guardar</span>
          </button>
        </div>
      </div>
    </div>
  );
}

