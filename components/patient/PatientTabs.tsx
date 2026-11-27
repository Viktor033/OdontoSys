"use client";

import React, { useState } from "react";
import { ClipboardList, ActivitySquare, CalendarDays, FileText, DollarSign, Sparkles } from "lucide-react";

import TabResumen from "./TabResumen";
import TabTurnos from "./TabTurnos";
import TabHistoriales from "./TabHistoriales";
import TabPresupuestos from "./TabPresupuestos";
import TabAsistenteIA from "./TabAsistenteIA";
import OdontogramPage from "../odontogram/OdontogramPage"; // From V3
import { PatientRecord } from "../odontogram/OdontogramPrintSheet";

export default function PatientTabs({
  patient,
  onPrint,
  activeTab: controlledTab,
  onTabChange,
}: {
  patient?: PatientRecord;
  onPrint?: () => void;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}) {
  const [internalTab, setInternalTab] = useState("resumen");
  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = onTabChange ?? setInternalTab;

  const tabs = [
    { id: "resumen", label: "Resumen", icon: ClipboardList },
    { id: "odontograma", label: "Odontograma", icon: ActivitySquare },
    { id: "turnos", label: "Turnos", icon: CalendarDays },
    { id: "historiales", label: "Historiales y Notas", icon: FileText },
    { id: "presupuestos", label: "Presupuestos y Pagos", icon: DollarSign },
    { id: "ia", label: "Asistente IA", icon: Sparkles },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-210px)] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      {/* Tab Navigation */}
      <div className="flex overflow-x-auto scrollbar-hide border-b border-slate-200 dark:border-slate-800 mb-6 shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === tab.id
                ? "border-[#1B4F8A] dark:border-slate-300 text-[#1B4F8A] dark:text-slate-100"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700"
            }`}
          >
            <tab.icon size={16} className={activeTab === tab.id ? "text-[#1B4F8A] dark:text-slate-200" : "text-slate-400"} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content Area */}
      {/* Renders all tabs with 'hidden' to preserve state (like IA chat or Odontogram) */}
      <div className="flex-1 min-h-0 relative">
        <div className={`h-full ${activeTab === "resumen" ? "block" : "hidden"}`}>
          <TabResumen />
        </div>
        
        <div className={`h-full ${activeTab === "odontograma" ? "block" : "hidden"}`}>
          <div className="h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[12px] p-4 overflow-hidden flex flex-col">
            <div className="flex justify-between items-center mb-4 shrink-0 border-b border-slate-100 dark:border-slate-800 pb-4">
              <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Odontograma Interactivo</h2>
              <button className="text-sm font-medium text-[#2E86C1] dark:text-slate-300 hover:text-[#1B4F8A] transition-colors">
                Ver Evolución Histórica
              </button>
            </div>
            {/* Embedded Odontogram Module */}
            <div className="flex-1 overflow-y-auto">
              <OdontogramPage initialPatientId={patient?.id || 1} />
            </div>
          </div>
        </div>

        <div className={`h-full ${activeTab === "turnos" ? "block" : "hidden"}`}>
          <TabTurnos />
        </div>

        <div className={`h-full ${activeTab === "historiales" ? "block" : "hidden"}`}>
          <TabHistoriales patient={patient} onPrint={onPrint} />
        </div>

        <div className={`h-full ${activeTab === "presupuestos" ? "block" : "hidden"}`}>
          <TabPresupuestos patient={patient} />
        </div>

        <div className={`h-full ${activeTab === "ia" ? "block" : "hidden"}`}>
          <TabAsistenteIA />
        </div>
      </div>
    </div>
  );
}
