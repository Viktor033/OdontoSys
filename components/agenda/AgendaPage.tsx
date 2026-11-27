"use client";

import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  User,
  Edit2,
  CheckCircle2,
  Check,
  XCircle,
  DollarSign,
  CreditCard,
  X,
  CalendarDays,
} from "lucide-react";
import { addDays, subDays, startOfWeek, format, isSameDay } from "date-fns";
import { es } from "date-fns/locale";
import NewAppointmentModal from "./NewAppointmentModal";
import {
  ClinicAppointment,
  loadClinicAppointments,
  saveClinicAppointments,
  getMonthlyFinancialSummary,
} from "../finance/clinicFinanceStore";

export default function AgendaPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appointments, setAppointments] = useState<ClinicAppointment[]>([]);
  const [editingAppt, setEditingAppt] = useState<ClinicAppointment | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setAppointments(loadClinicAppointments());
    const handleSync = () => setAppointments(loadClinicAppointments());
    window.addEventListener("clinic-finance-updated", handleSync);
    return () => window.removeEventListener("clinic-finance-updated", handleSync);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const updateAppointments = (updated: ClinicAppointment[]) => {
    setAppointments(updated);
    saveClinicAppointments(updated);
  };

  // Cambio rápido de estado (Asistió, Confirmó, Canceló) directo desde la tarjeta del turno
  const handleQuickStatus = (id: number, status: ClinicAppointment["attendanceStatus"], e: React.MouseEvent) => {
    e.stopPropagation();
    const target = appointments.find(a => a.id === id);
    const updated = appointments.map(a => (a.id === id ? { ...a, attendanceStatus: status } : a));
    updateAppointments(updated);
    if (target) {
      const label = status === "ASISTIO" ? "Asistió" : status === "CONFIRMADO" ? "Confirmado" : "Cancelado";
      showToast(`Turno de ${target.patient} marcado como: ${label}`);
    }
  };

  // Guardar edición completa del turno (asistencia + pago completo o en cuotas)
  const handleSaveEditAppt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAppt) return;

    const normalized: ClinicAppointment = {
      ...editingAppt,
      amountPaid:
        editingAppt.paymentMode === "SIN_COBRO"
          ? 0
          : editingAppt.paymentMode === "COMPLETO"
          ? editingAppt.totalCost
          : Number(editingAppt.amountPaid) || 0,
    };

    const updated = appointments.map(a => (a.id === normalized.id ? normalized : a));
    updateAppointments(updated);
    setEditingAppt(null);
    showToast(
      `Turno de ${normalized.patient} actualizado. Recaudado del turno: $ ${normalized.amountPaid.toLocaleString("es-AR")} impactado en el mes.`
    );
  };

  const summary = getMonthlyFinancialSummary(appointments);

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const hours = Array.from({ length: 10 }, (_, i) => i + 9);

  const days = Array.from({ length: 5 }).map((_, i) => {
    const date = addDays(weekStart, i);
    return {
      name: format(date, "EEEE", { locale: es }),
      date: format(date, "dd"),
      isToday: isSameDay(date, new Date()),
      fullDate: date,
    };
  });

  const handlePrevWeek = () => setCurrentDate(subDays(currentDate, 7));
  const handleNextWeek = () => setCurrentDate(addDays(currentDate, 7));
  const weekRangeLabel = `${format(weekStart, "dd")} - ${format(addDays(weekStart, 4), "dd MMMM yyyy", { locale: es })}`;

  const getTypeStyle = (app: ClinicAppointment) => {
    if (app.attendanceStatus === "CANCELADO") {
      return "bg-red-100/80 text-red-800 border-red-300 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800 opacity-75";
    }
    if (app.attendanceStatus === "ASISTIO") {
      return "bg-emerald-100/90 text-emerald-900 border-emerald-400 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-700";
    }
    switch (app.type) {
      case "consulta":
        return "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/40 dark:text-blue-200 dark:border-blue-700";
      case "tratamiento":
        return "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/40 dark:text-amber-200 dark:border-amber-700";
      case "cirugia":
        return "bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-900/40 dark:text-purple-200 dark:border-purple-700";
      case "control":
        return "bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-900/40 dark:text-sky-200 dark:border-sky-700";
      case "prevencion":
        return "bg-teal-100 text-teal-800 border-teal-300 dark:bg-teal-900/40 dark:text-teal-200 dark:border-teal-700";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700";
    }
  };

  const getAttendanceBadge = (status: ClinicAppointment["attendanceStatus"]) => {
    switch (status) {
      case "ASISTIO":
        return <span className="px-1.5 py-0.5 text-[9px] font-extrabold rounded bg-[#27AE60] text-white">ASISTIÓ</span>;
      case "CONFIRMADO":
        return <span className="px-1.5 py-0.5 text-[9px] font-extrabold rounded bg-[#2E86C1] text-white">CONFIRMADO</span>;
      case "CANCELADO":
        return <span className="px-1.5 py-0.5 text-[9px] font-extrabold rounded bg-[#E74C3C] text-white">CANCELADO</span>;
      default:
        return <span className="px-1.5 py-0.5 text-[9px] font-bold rounded bg-slate-500 text-white">PENDIENTE</span>;
    }
  };

  return (
    <>
      <div className="flex flex-col h-full gap-4">
        {/* Barra Superior de Impacto en Recaudación del Mes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 shrink-0">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[12px] p-3.5 flex items-center justify-between shadow-sm">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase">Recaudado del Mes (Total)</span>
              <div className="text-xl font-extrabold text-[#27AE60] mt-0.5">
                $ {summary.totalMonthlyRevenue.toLocaleString("es-AR")}
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Incluye $ {summary.collectedFromAppointments.toLocaleString("es-AR")} cobrados en agenda
              </span>
            </div>
            <div className="p-2.5 rounded-[10px] bg-green-50 dark:bg-slate-800 text-[#27AE60]">
              <DollarSign size={20} />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[12px] p-3.5 flex items-center justify-between shadow-sm">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase">Saldo en Cuotas de Turnos</span>
              <div className="text-xl font-extrabold text-amber-500 mt-0.5">
                $ {summary.pendingInInstallments.toLocaleString("es-AR")}
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Pendiente de cobro en próximas sesiones
              </span>
            </div>
            <div className="p-2.5 rounded-[10px] bg-amber-50 dark:bg-slate-800 text-amber-500">
              <CreditCard size={20} />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[12px] p-3.5 flex items-center justify-between shadow-sm">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase">Asistencia y Confirmación</span>
              <div className="text-base font-bold text-slate-800 dark:text-slate-100 mt-0.5">
                {summary.attendedCount} Asistieron • {summary.confirmedCount} Confirmados
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {summary.cancelledCount} Cancelados • {summary.pendingCount} Sin confirmar
              </span>
            </div>
            <div className="p-2.5 rounded-[10px] bg-blue-50 dark:bg-slate-800 text-[#2E86C1]">
              <CheckCircle2 size={20} />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[12px] p-3.5 flex flex-col justify-center shadow-sm">
            <span className="text-[11px] font-bold text-slate-400 uppercase">Control Rápido</span>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              Hacé clic en cualquier turno o en sus botones para marcar <strong>Asistió / Confirmó / Canceló</strong> y registrar el cobro.
            </p>
          </div>
        </div>

        {toast && (
          <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 px-4 py-2.5 rounded-[10px] flex items-center justify-between text-xs font-semibold shrink-0 animate-in fade-in duration-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#27AE60] shrink-0" />
              <span>{toast}</span>
            </div>
            <button onClick={() => setToast(null)}>
              <X size={14} />
            </button>
          </div>
        )}

        {/* Contenedor Principal del Calendario */}
        <div className="flex flex-col flex-1 min-h-0 bg-white dark:bg-slate-900 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
          {/* Header Agenda */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Agenda Semanal</h1>
              <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-[8px] p-1">
                <button className="px-3 py-1 text-sm font-medium bg-white dark:bg-slate-700 text-[#1B4F8A] dark:text-blue-400 rounded-[6px] shadow-sm">
                  Semana
                </button>
                <button className="px-3 py-1 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
                  Día
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevWeek}
                  className="p-1.5 border border-slate-200 dark:border-slate-700 rounded-[8px] text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 min-w-[140px] text-center capitalize">
                  {weekRangeLabel}
                </span>
                <button
                  onClick={handleNextWeek}
                  className="p-1.5 border border-slate-200 dark:border-slate-700 rounded-[8px] text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 bg-[#1B4F8A] text-white px-4 py-2 rounded-[8px] text-sm font-medium hover:bg-blue-800 transition-colors whitespace-nowrap ml-auto cursor-pointer"
              >
                <Plus size={16} /> Nuevo Turno
              </button>
            </div>
          </div>

          {/* Grid Calendario */}
          <div className="flex flex-1 overflow-hidden">
            {/* Columna de Horas */}
            <div className="w-16 flex flex-col border-r border-slate-200 dark:border-slate-800 shrink-0 bg-slate-50 dark:bg-slate-900/50">
              <div className="h-14 border-b border-slate-200 dark:border-slate-800"></div>
              <div className="flex-1 overflow-y-hidden">
                {hours.map(hour => (
                  <div
                    key={hour}
                    className="h-24 flex items-start justify-center text-xs font-medium text-slate-400 pt-2 border-b border-transparent"
                  >
                    {hour}:00
                  </div>
                ))}
              </div>
            </div>

            {/* Columnas de Días */}
            <div className="flex-1 flex overflow-x-auto overflow-y-auto">
              {days.map((day, dayIdx) => (
                <div
                  key={dayIdx}
                  className="flex-1 min-w-[190px] flex flex-col border-r border-slate-100 dark:border-slate-800"
                >
                  {/* Header del Día */}
                  <div
                    className={`h-14 flex flex-col items-center justify-center border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10 ${
                      day.isToday ? "bg-blue-50 dark:bg-blue-900/20" : "bg-white dark:bg-slate-900"
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold capitalize ${
                        day.isToday ? "text-[#1B4F8A] dark:text-blue-400" : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {day.name}
                    </span>
                    <span
                      className={`text-lg font-bold ${
                        day.isToday ? "text-[#1B4F8A] dark:text-blue-400" : "text-slate-800 dark:text-slate-200"
                      }`}
                    >
                      {day.date}
                    </span>
                  </div>

                  {/* Slots de Horas (96px por hora para que entren cómodos los botones) */}
                  <div className="relative flex-1">
                    {hours.map(hour => (
                      <div
                        key={hour}
                        onClick={() => setIsModalOpen(true)}
                        className="h-24 border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group"
                      >
                        <div className="opacity-0 group-hover:opacity-100 absolute left-2 mt-1 text-[10px] text-[#2E86C1] font-medium flex items-center gap-1">
                          <Plus size={10} /> Agendar
                        </div>
                      </div>
                    ))}

                    {/* Eventos (Turnos con botones de edición rápida y cobro) */}
                    {appointments
                      .filter(a => a.dayIdx === dayIdx)
                      .map(app => {
                        const slotHeight = Math.max(92, (app.duration / 60) * 96 - 6);
                        return (
                          <div
                            key={app.id}
                            onClick={() => setEditingAppt({ ...app })}
                            className={`absolute left-1 right-1 rounded-[10px] border p-2 cursor-pointer shadow-sm hover:shadow-md transition-all flex flex-col justify-between ${getTypeStyle(
                              app
                            )}`}
                            style={{
                              top: `${(app.hour - 9) * 96 + 3}px`,
                              minHeight: `${slotHeight}px`,
                              zIndex: 20,
                            }}
                          >
                            <div>
                              <div className="flex justify-between items-start gap-1">
                                <span className="text-xs font-bold truncate">{app.title}</span>
                                {getAttendanceBadge(app.attendanceStatus)}
                              </div>

                              <div className="flex items-center justify-between gap-1 mt-1">
                                <div className="flex items-center gap-1 min-w-0">
                                  <User size={11} className="shrink-0" />
                                  <span className="text-[11px] font-semibold truncate">{app.patient}</span>
                                </div>
                                <span className="text-[10px] opacity-75 shrink-0">{app.time}</span>
                              </div>

                              {/* Información de lo abonado en este turno */}
                              <div className="mt-1 flex items-center justify-between text-[10px] font-bold bg-black/5 dark:bg-black/25 px-1.5 py-0.5 rounded">
                                <span>
                                  {app.paymentMode === "COMPLETO"
                                    ? "Pago Completo"
                                    : app.paymentMode === "CUOTAS"
                                    ? `En ${app.installmentsCount} Cuotas`
                                    : "Sin cobro"}
                                </span>
                                <span>$ {app.amountPaid.toLocaleString("es-AR")}</span>
                              </div>
                            </div>

                            {/* Botonera rápida de Estado y Edición */}
                            <div className="flex items-center justify-between gap-1 mt-1.5 pt-1 border-t border-black/10 dark:border-white/10">
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={(e) => handleQuickStatus(app.id, "ASISTIO", e)}
                                  className={`px-1.5 py-0.5 rounded text-[9px] font-bold transition-colors cursor-pointer ${
                                    app.attendanceStatus === "ASISTIO"
                                      ? "bg-[#27AE60] text-white"
                                      : "bg-white/80 dark:bg-slate-900/80 hover:bg-[#27AE60] hover:text-white"
                                  }`}
                                  title="Marcar que Asistió"
                                >
                                  ✓ Asistió
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => handleQuickStatus(app.id, "CONFIRMADO", e)}
                                  className={`px-1.5 py-0.5 rounded text-[9px] font-bold transition-colors cursor-pointer ${
                                    app.attendanceStatus === "CONFIRMADO"
                                      ? "bg-[#2E86C1] text-white"
                                      : "bg-white/80 dark:bg-slate-900/80 hover:bg-[#2E86C1] hover:text-white"
                                  }`}
                                  title="Marcar como Confirmado"
                                >
                                  Confirmó
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => handleQuickStatus(app.id, "CANCELADO", e)}
                                  className={`px-1.5 py-0.5 rounded text-[9px] font-bold transition-colors cursor-pointer ${
                                    app.attendanceStatus === "CANCELADO"
                                      ? "bg-[#E74C3C] text-white"
                                      : "bg-white/80 dark:bg-slate-900/80 hover:bg-[#E74C3C] hover:text-white"
                                  }`}
                                  title="Marcar como Cancelado"
                                >
                                  ✕
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setEditingAppt({ ...app });
                                }}
                                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#1B4F8A] text-white hover:bg-blue-800 cursor-pointer"
                                title="Editar turno y registrar pago"
                              >
                                <Edit2 size={9} /> Cobro / Editar
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MODAL DE EDICIÓN DE TURNO: ASISTENCIA + COBRO COMPLETO O EN CUOTAS */}
      {editingAppt && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={() => setEditingAppt(null)} />
          <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[16px] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-800/50">
              <div>
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <CalendarDays size={18} className="text-[#1B4F8A] dark:text-blue-400" />
                  Editar Turno y Cobro — {editingAppt.patient}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {editingAppt.title} • Horario: {editingAppt.time} hs
                </p>
              </div>
              <button onClick={() => setEditingAppt(null)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveEditAppt} className="p-6 space-y-5 max-h-[85vh] overflow-y-auto">
              {/* 1. Estado de Asistencia del Turno */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  1. Estado del Turno (Asistencia / Confirmación)
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setEditingAppt({ ...editingAppt, attendanceStatus: "CONFIRMADO" })}
                    className={`py-2.5 px-3 rounded-[10px] border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      editingAppt.attendanceStatus === "CONFIRMADO"
                        ? "bg-[#2E86C1] text-white border-[#2E86C1] shadow-sm"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <Check size={15} /> Confirmó Turno
                  </button>

                  <button
                    type="button"
                    onClick={() => setEditingAppt({ ...editingAppt, attendanceStatus: "ASISTIO" })}
                    className={`py-2.5 px-3 rounded-[10px] border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      editingAppt.attendanceStatus === "ASISTIO"
                        ? "bg-[#27AE60] text-white border-[#27AE60] shadow-sm"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <CheckCircle2 size={15} /> Asistió
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setEditingAppt({
                        ...editingAppt,
                        attendanceStatus: "CANCELADO",
                        paymentMode: "SIN_COBRO",
                        amountPaid: 0,
                      })
                    }
                    className={`py-2.5 px-3 rounded-[10px] border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      editingAppt.attendanceStatus === "CANCELADO"
                        ? "bg-[#E74C3C] text-white border-[#E74C3C] shadow-sm"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <XCircle size={15} /> Canceló
                  </button>
                </div>
              </div>

              {/* 2. Modalidad de Pago en el Turno */}
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  2. Cobro del Turno (Repercute en Recaudación del Mes)
                </label>

                <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-[10px]">
                  <button
                    type="button"
                    onClick={() =>
                      setEditingAppt({
                        ...editingAppt,
                        paymentMode: "COMPLETO",
                        amountPaid: editingAppt.totalCost,
                        installmentsCount: 1,
                      })
                    }
                    className={`py-2 px-2 rounded-[8px] text-xs font-bold transition-all cursor-pointer ${
                      editingAppt.paymentMode === "COMPLETO"
                        ? "bg-white dark:bg-slate-900 text-[#27AE60] shadow-xs"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    Abonó Completo
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setEditingAppt({
                        ...editingAppt,
                        paymentMode: "CUOTAS",
                        installmentsCount: editingAppt.installmentsCount > 1 ? editingAppt.installmentsCount : 3,
                        amountPaid:
                          editingAppt.amountPaid > 0 && editingAppt.amountPaid < editingAppt.totalCost
                            ? editingAppt.amountPaid
                            : Math.round(editingAppt.totalCost / 3),
                      })
                    }
                    className={`py-2 px-2 rounded-[8px] text-xs font-bold transition-all cursor-pointer ${
                      editingAppt.paymentMode === "CUOTAS"
                        ? "bg-white dark:bg-slate-900 text-[#2E86C1] shadow-xs"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    Abonó en Cuotas
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setEditingAppt({
                        ...editingAppt,
                        paymentMode: "SIN_COBRO",
                        amountPaid: 0,
                      })
                    }
                    className={`py-2 px-2 rounded-[8px] text-xs font-bold transition-all cursor-pointer ${
                      editingAppt.paymentMode === "SIN_COBRO"
                        ? "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 shadow-xs"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    Sin Cobro Hoy
                  </button>
                </div>

                {/* Campos financieros según la modalidad elegida */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                      Valor Total del Tratamiento ($)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={editingAppt.totalCost}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 0;
                        setEditingAppt({
                          ...editingAppt,
                          totalCost: val,
                          amountPaid: editingAppt.paymentMode === "COMPLETO" ? val : editingAppt.amountPaid,
                        });
                      }}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-semibold outline-none"
                    />
                  </div>

                  {editingAppt.paymentMode !== "SIN_COBRO" && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#27AE60] uppercase">
                        Monto Abonado Hoy ($) *
                      </label>
                      <input
                        type="number"
                        min={0}
                        readOnly={editingAppt.paymentMode === "COMPLETO"}
                        value={editingAppt.paymentMode === "COMPLETO" ? editingAppt.totalCost : editingAppt.amountPaid}
                        onChange={(e) =>
                          setEditingAppt({ ...editingAppt, amountPaid: Number(e.target.value) || 0 })
                        }
                        className="w-full px-3 py-2 border border-green-300 dark:border-green-800 rounded-[8px] bg-green-50/40 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-bold outline-none"
                      />
                    </div>
                  )}
                </div>

                {editingAppt.paymentMode === "CUOTAS" && (
                  <div className="grid grid-cols-2 gap-4 bg-blue-50/50 dark:bg-slate-800/60 p-3 rounded-[10px] border border-blue-200 dark:border-slate-700">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                        Plan de Cuotas
                      </label>
                      <select
                        value={editingAppt.installmentsCount}
                        onChange={(e) => {
                          const count = Number(e.target.value);
                          setEditingAppt({
                            ...editingAppt,
                            installmentsCount: count,
                            amountPaid: Math.round(editingAppt.totalCost / count),
                          });
                        }}
                        className="w-full px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs outline-none"
                      >
                        <option value={2}>2 cuotas</option>
                        <option value={3}>3 cuotas</option>
                        <option value={4}>4 cuotas</option>
                        <option value={6}>6 cuotas</option>
                        <option value={12}>12 cuotas</option>
                      </select>
                    </div>
                    <div className="flex flex-col justify-center text-xs">
                      <span className="text-slate-500 dark:text-slate-400">Saldo restante en cuotas:</span>
                      <span className="text-sm font-bold text-amber-600 dark:text-amber-400">
                        $ {Math.max(0, editingAppt.totalCost - editingAppt.amountPaid).toLocaleString("es-AR")}
                      </span>
                    </div>
                  </div>
                )}

                {editingAppt.paymentMode !== "SIN_COBRO" && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                        Medio de Pago
                      </label>
                      <select
                        value={editingAppt.paymentMethod}
                        onChange={(e) => setEditingAppt({ ...editingAppt, paymentMethod: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                      >
                        <option>Transferencia</option>
                        <option>Efectivo</option>
                        <option>Tarjeta Débito</option>
                        <option>Tarjeta Crédito</option>
                        <option>MercadoPago</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                        N° Comprobante / Ref
                      </label>
                      <input
                        type="text"
                        value={editingAppt.paymentRef}
                        onChange={(e) => setEditingAppt({ ...editingAppt, paymentRef: e.target.value })}
                        placeholder="Ej. TR-55120 o CAJA"
                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingAppt(null)}
                  className="px-4 py-2 rounded-[8px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-[8px] text-sm font-semibold text-white bg-[#27AE60] hover:bg-green-600 cursor-pointer shadow-sm"
                >
                  Guardar Cambios y Actualizar Recaudación
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <NewAppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
