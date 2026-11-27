"use client";

import React, { useEffect, useState } from "react";
import { Clock, Edit2, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import {
  ClinicAppointment,
  loadClinicAppointments,
  saveClinicAppointments,
} from "../finance/clinicFinanceStore";

export default function AgendaToday() {
  const [appointments, setAppointments] = useState<ClinicAppointment[]>([]);

  useEffect(() => {
    setAppointments(loadClinicAppointments());
    const handleSync = () => setAppointments(loadClinicAppointments());
    window.addEventListener("clinic-finance-updated", handleSync);
    return () => window.removeEventListener("clinic-finance-updated", handleSync);
  }, []);

  const toggleStatus = (id: number, status: ClinicAppointment["attendanceStatus"]) => {
    const updated = appointments.map(a => (a.id === id ? { ...a, attendanceStatus: status } : a));
    setAppointments(updated);
    saveClinicAppointments(updated);
  };

  const getStatusBadge = (status: ClinicAppointment["attendanceStatus"]) => {
    switch (status) {
      case "ASISTIO":
        return <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-green-100 dark:bg-green-900/40 text-[#27AE60]">ASISTIÓ</span>;
      case "CONFIRMADO":
        return <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-blue-100 dark:bg-blue-900/40 text-[#2E86C1]">CONFIRMADO</span>;
      case "CANCELADO":
        return <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-red-100 dark:bg-red-900/40 text-[#E74C3C]">CANCELADO</span>;
      default:
        return <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600">PENDIENTE</span>;
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[12px] shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50 shrink-0">
        <h2 className="font-semibold text-slate-800 dark:text-slate-100 text-base flex items-center gap-2">
          <Clock size={18} className="text-[#1B4F8A] dark:text-blue-400" />
          Agenda de Hoy (Sincronizada)
        </h2>
        <Link
          href="/agenda"
          className="text-xs font-semibold text-[#2E86C1] dark:text-blue-400 hover:underline"
        >
          Abrir Agenda y Cobros →
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
        <div className="space-y-1">
          {appointments.map((apt) => (
            <div
              key={apt.id}
              className="flex items-center justify-between p-2.5 rounded-[10px] transition-colors border border-transparent hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="text-sm font-bold text-slate-700 dark:text-slate-300 w-11 shrink-0">{apt.time}</div>
                <div className="w-8 h-8 rounded-full bg-[#1B4F8A] text-white flex items-center justify-center text-xs font-medium shrink-0">
                  {apt.patient.split(" ").map(n => n[0]).join("").substring(0, 2)}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{apt.patient}</span>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="truncate">{apt.title}</span>
                    <span>•</span>
                    <span className="text-[#27AE60] font-semibold">
                      {apt.amountPaid > 0
                        ? `Abonó $ ${apt.amountPaid.toLocaleString("es-AR")} (${apt.paymentMode === "COMPLETO" ? "Total" : "Cuota"})`
                        : "Sin cobro reg."}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <div className="hidden sm:block">{getStatusBadge(apt.attendanceStatus)}</div>
                <button
                  onClick={() => toggleStatus(apt.id, "ASISTIO")}
                  className="px-2 py-1 text-[10px] font-bold rounded bg-green-50 dark:bg-slate-800 text-[#27AE60] hover:bg-[#27AE60] hover:text-white transition-colors cursor-pointer"
                  title="Marcar Asistió"
                >
                  ✓
                </button>
                <Link
                  href="/agenda"
                  className="text-[#2E86C1] dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-slate-800 p-1.5 rounded-[8px] transition-colors"
                  title="Editar turno y pago"
                >
                  <Edit2 size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
