"use client";

import React, { useEffect, useState } from "react";
import { CalendarDays, Users, AlertCircle, DollarSign } from "lucide-react";
import KPICard from "./KPICard";
import AgendaToday from "./AgendaToday";
import AlertsPanel from "./AlertsPanel";
import QuickActions from "./QuickActions";
import MetricsCharts from "./MetricsCharts";
import { getMonthlyFinancialSummary } from "../finance/clinicFinanceStore";

export default function DashboardPage() {
  const [summary, setSummary] = useState(() => getMonthlyFinancialSummary());

  useEffect(() => {
    setSummary(getMonthlyFinancialSummary());
    const handleSync = () => setSummary(getMonthlyFinancialSummary());
    window.addEventListener("clinic-finance-updated", handleSync);
    return () => window.removeEventListener("clinic-finance-updated", handleSync);
  }, []);

  const currentDate = new Date().toLocaleDateString("es-AR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  
  const formattedDate = currentDate.charAt(0).toUpperCase() + currentDate.slice(1);
  const monthlyGoal = 1500000;
  const goalPct = Math.min(100, Math.round((summary.totalMonthlyRevenue / monthlyGoal) * 100));

  return (
    <div className="flex flex-col gap-4 lg:gap-6 h-full max-w-[1400px] mx-auto pb-4">
      {/* Fila 1: Saludo + Fecha */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shrink-0">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#1B4F8A] dark:text-slate-100">Buenos días, Dr. Ricardo 👋</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm lg:text-base mt-0.5">{formattedDate}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 text-[#1B4F8A] dark:text-slate-200 px-4 py-2.5 rounded-[10px] border border-slate-200 dark:border-slate-800 text-sm font-medium w-full sm:w-auto text-center sm:text-left">
          "Tenés 8 pacientes hoy — ¡gran día por delante!"
        </div>
      </div>

      {/* Fila 2: KPIs del Día */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <KPICard
          title="Turnos Hoy"
          mainValue={`${summary.attendedCount + summary.confirmedCount}/${summary.totalAppointments}`}
          subtext={`${summary.attendedCount} asistieron | ${summary.cancelledCount} cancelado | ${summary.pendingCount} sin confirmar`}
          icon={CalendarDays}
          borderColorClass="border-[#27AE60]"
          iconColorClass="text-[#27AE60] bg-green-50 dark:bg-slate-800"
        />
        <KPICard
          title="Pacientes Nuevos"
          mainValue="3"
          subtext="2 en lista de espera"
          icon={Users}
          borderColorClass="border-[#2E86C1]"
          iconColorClass="text-[#2E86C1] bg-sky-50 dark:bg-slate-800"
        />
        <KPICard
          title="Saldo en Cuotas (Turnos)"
          mainValue={`$ ${summary.pendingInInstallments.toLocaleString("es-AR")}`}
          subtext={`${summary.cancelledCount} turnos cancelados`}
          icon={AlertCircle}
          borderColorClass="border-slate-200 dark:border-slate-700"
          iconColorClass="text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800"
        />
        <KPICard
          title="Recaudado del Mes"
          mainValue={`$ ${summary.totalMonthlyRevenue.toLocaleString("es-AR")}`}
          subtext={`${goalPct}% del objetivo ($ ${summary.collectedFromAppointments.toLocaleString("es-AR")} por agenda)`}
          progress={goalPct}
          icon={DollarSign}
          borderColorClass="border-[#27AE60]"
          iconColorClass="text-[#27AE60] bg-green-50 dark:bg-slate-800"
        />
      </div>

      {/* Fila 3: Agenda y Alertas */}
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 shrink-0 lg:h-[300px]">
        <div className="lg:w-[60%] h-[300px] lg:h-full">
          <AgendaToday />
        </div>
        <div className="lg:w-[40%] h-[300px] lg:h-full">
          <AlertsPanel />
        </div>
      </div>

      {/* Fila 4: Accesos Rápidos */}
      <div className="shrink-0">
        <QuickActions />
      </div>

      {/* Fila 5: KPIs del Mes (Gráficos) */}
      <div className="shrink-0 mt-1 lg:mt-2">
        <MetricsCharts />
      </div>
    </div>
  );
}
