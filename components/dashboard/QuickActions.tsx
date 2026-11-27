"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  UserPlus,
  CalendarPlus,
  ActivitySquare,
  FilePlus,
  BadgeDollarSign,
  X,
  User,
  FileText,
  Printer,
  Plus,
  Trash2,
  CheckCircle2,
  Send,
} from "lucide-react";
import NewPatientModal from "../patient/NewPatientModal";
import NewAppointmentModal from "../agenda/NewAppointmentModal";
import OdontogramPrintSheet, {
  MOCK_PATIENTS_DATA,
  PatientRecord,
  buildTeethForPatient,
} from "../odontogram/OdontogramPrintSheet";

interface BudgetItem {
  id: number;
  tooth: string;
  procedure: string;
  price: number;
}

export default function QuickActions() {
  const router = useRouter();
  const [isNewPatientOpen, setIsNewPatientOpen] = useState(false);
  const [isNewAppointmentOpen, setIsNewAppointmentOpen] = useState(false);
  const [isNewHistoryOpen, setIsNewHistoryOpen] = useState(false);
  const [isNewBudgetOpen, setIsNewBudgetOpen] = useState(false);

  // History modal state
  const [historyPatientId, setHistoryPatientId] = useState<number>(MOCK_PATIENTS_DATA[0].id);
  const [historyType, setHistoryType] = useState("Evolución");
  const [historyTooth, setHistoryTooth] = useState("");
  const [historyProcedure, setHistoryProcedure] = useState("");
  const [historyNotes, setHistoryNotes] = useState("");
  const [historySavedToast, setHistorySavedToast] = useState(false);

  // Budget modal state
  const [budgetPatientId, setBudgetPatientId] = useState<number>(MOCK_PATIENTS_DATA[0].id);
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>([
    { id: 1, tooth: "16", procedure: "Obturación compuesta (Resina)", price: 45000 },
  ]);
  const [newItemTooth, setNewItemTooth] = useState("");
  const [newItemProc, setNewItemProc] = useState("");
  const [newItemPrice, setNewItemPrice] = useState("");
  const [budgetDiscount, setBudgetDiscount] = useState<number>(0);
  const [budgetSavedToast, setBudgetSavedToast] = useState(false);

  // Patient selected for B&W printing
  const [patientToPrint, setPatientToPrint] = useState<PatientRecord | null>(null);

  const triggerPrintForPatient = (patient: PatientRecord) => {
    setPatientToPrint(patient);
    setTimeout(() => {
      window.print();
    }, 80);
  };

  const handleSaveHistory = (e: React.FormEvent, shouldPrint = false) => {
    e.preventDefault();
    const patient = MOCK_PATIENTS_DATA.find(p => p.id === historyPatientId) || MOCK_PATIENTS_DATA[0];
    if (historyProcedure.trim() || historyNotes.trim()) {
      patient.clinicalHistory.unshift({
        date: new Date().toLocaleDateString("es-AR"),
        tooth: historyTooth.trim() || "General",
        type: historyType,
        procedure: historyProcedure.trim() || `Nota de ${historyType}`,
        professional: "Dr. Ricardo Pérez",
        notes: historyNotes.trim() || "Control clínico sin particularidades.",
      });
    }
    setHistorySavedToast(true);
    setTimeout(() => {
      setHistorySavedToast(false);
      setIsNewHistoryOpen(false);
      setHistoryTooth("");
      setHistoryProcedure("");
      setHistoryNotes("");
      if (shouldPrint) {
        triggerPrintForPatient(patient);
      }
    }, 900);
  };

  const handleAddBudgetItem = () => {
    if (!newItemProc.trim() || !newItemPrice) return;
    setBudgetItems(prev => [
      ...prev,
      {
        id: Date.now(),
        tooth: newItemTooth.trim() || "Gral.",
        procedure: newItemProc.trim(),
        price: Number(newItemPrice) || 0,
      },
    ]);
    setNewItemTooth("");
    setNewItemProc("");
    setNewItemPrice("");
  };

  const handleRemoveBudgetItem = (id: number) => {
    setBudgetItems(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = budgetItems.reduce((acc, item) => acc + item.price, 0);
  const totalBudget = Math.max(0, subtotal - (subtotal * budgetDiscount) / 100);

  const handleSaveBudget = (e: React.FormEvent) => {
    e.preventDefault();
    setBudgetSavedToast(true);
    setTimeout(() => {
      setBudgetSavedToast(false);
      setIsNewBudgetOpen(false);
    }, 1000);
  };

  const handleWhatsAppFromQuickBudget = () => {
    const patient = MOCK_PATIENTS_DATA.find(p => p.id === budgetPatientId) || MOCK_PATIENTS_DATA[0];
    const rawPhone = (patient.phone || "1154328910").replace(/\D/g, "");
    const phoneDigits = rawPhone.startsWith("54") ? rawPhone : `549${rawPhone}`;

    const itemsText = budgetItems
      .map(i => `• Pieza ${i.tooth}: ${i.procedure} — $ ${i.price.toLocaleString("es-AR")}`)
      .join("\n");

    const msg =
      `Hola *${patient.name}*, te enviamos del Consultorio Odontológico tu presupuesto:\n\n` +
      `*Detalle de Prestaciones:*\n${itemsText}\n\n` +
      (budgetDiscount > 0 ? `*Subtotal:* $ ${subtotal.toLocaleString("es-AR")} (Desc. ${budgetDiscount}%)\n` : "") +
      `💰 *Total Presupuestado:* $ ${totalBudget.toLocaleString("es-AR")}\n\n` +
      `Quedamos a tu disposición para coordinar el plan de cuotas y turnos.`;

    window.open(`https://wa.me/${phoneDigits}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  const handlePrintFromQuickBudget = () => {
    document.body.classList.add("printing-budget");
    setTimeout(() => {
      window.print();
      document.body.classList.remove("printing-budget");
    }, 100);
  };

  const actions = [
    {
      icon: UserPlus,
      label: "Nuevo Paciente",
      color: "text-[#1B4F8A]",
      bg: "bg-blue-50",
      onClick: () => setIsNewPatientOpen(true),
    },
    {
      icon: CalendarPlus,
      label: "Nuevo Turno",
      color: "text-[#2E86C1]",
      bg: "bg-sky-50",
      onClick: () => setIsNewAppointmentOpen(true),
    },
    {
      icon: ActivitySquare,
      label: "Abrir Odontograma",
      color: "text-[#27AE60]",
      bg: "bg-green-50",
      onClick: () => router.push("/odontograma"),
    },
    {
      icon: FilePlus,
      label: "Generar Historial",
      color: "text-slate-600",
      bg: "bg-slate-100",
      onClick: () => setIsNewHistoryOpen(true),
    },
    {
      icon: BadgeDollarSign,
      label: "Nuevo Presupuesto",
      color: "text-yellow-600",
      bg: "bg-yellow-50",
      onClick: () => setIsNewBudgetOpen(true),
    },
  ];

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 lg:gap-4 print:hidden">
        {actions.map((action, idx) => (
          <button
            key={idx}
            type="button"
            onClick={action.onClick}
            className="flex flex-col items-center justify-center p-3 lg:p-4 rounded-[12px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition-all group hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-[#2E86C1] cursor-pointer"
          >
            <div className={`p-2.5 rounded-[10px] ${action.bg} dark:bg-slate-800 ${action.color} dark:text-slate-300 mb-2 group-hover:scale-110 transition-transform`}>
              <action.icon size={22} />
            </div>
            <span className="text-xs lg:text-sm font-medium text-slate-700 dark:text-slate-300 text-center">{action.label}</span>
          </button>
        ))}
      </div>

      {/* 1. Modal Nuevo Paciente */}
      <NewPatientModal
        isOpen={isNewPatientOpen}
        onClose={() => setIsNewPatientOpen(false)}
      />

      {/* 2. Modal Nuevo Turno */}
      <NewAppointmentModal
        isOpen={isNewAppointmentOpen}
        onClose={() => setIsNewAppointmentOpen(false)}
      />

      {/* 4. Modal Generar Historial Clínico */}
      {isNewHistoryOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 print:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 dark:bg-slate-900/80 backdrop-blur-sm transition-opacity"
            onClick={() => setIsNewHistoryOpen(false)}
          />

          <div className="relative bg-white dark:bg-slate-900 rounded-[16px] shadow-2xl w-full max-w-lg flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <div className="p-1.5 bg-[#1B4F8A] text-white rounded-[8px]">
                  <FilePlus size={18} />
                </div>
                Generar Entrada de Historial Clínico
              </h2>
              <button
                onClick={() => setIsNewHistoryOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1"
              >
                <X size={20} />
              </button>
            </div>

            {historySavedToast ? (
              <div className="p-8 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/30 text-[#27AE60] flex items-center justify-center mb-3">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Historial registrado correctamente
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  La evolución clínica se guardó en la ficha del paciente.
                </p>
              </div>
            ) : (
              <form onSubmit={(e) => handleSaveHistory(e, false)} className="p-6 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Paciente <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select
                      value={historyPatientId}
                      onChange={(e) => setHistoryPatientId(Number(e.target.value))}
                      className="w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none text-sm"
                    >
                      {MOCK_PATIENTS_DATA.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} — DNI {p.dni} ({p.insurance})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Tipo de Registro
                    </label>
                    <select
                      value={historyType}
                      onChange={(e) => setHistoryType(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] outline-none text-sm"
                    >
                      <option value="Evolución">Evolución</option>
                      <option value="Procedimiento">Procedimiento</option>
                      <option value="Diagnóstico">Diagnóstico</option>
                      <option value="Cirugía">Cirugía / Extracción</option>
                      <option value="Endodoncia">Endodoncia</option>
                      <option value="Prevención">Limpieza / Prevención</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Pieza Dental (opcional)
                    </label>
                    <input
                      type="text"
                      value={historyTooth}
                      onChange={(e) => setHistoryTooth(e.target.value)}
                      placeholder="Ej. 16, 36 o General"
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Prestación / Tratamiento Realizado <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={historyProcedure}
                    onChange={(e) => setHistoryProcedure(e.target.value)}
                    placeholder="Ej. Obturación compuesta oclusal, Limpieza ultrasónica..."
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] outline-none text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Evolución y Notas Clínicas <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <FileText size={16} className="absolute left-3 top-3 text-slate-400" />
                    <textarea
                      required
                      value={historyNotes}
                      onChange={(e) => setHistoryNotes(e.target.value)}
                      placeholder="Detalle clínico del procedimiento, anestesia, materiales utilizados..."
                      className="w-full pl-9 pr-3 py-2 min-h-[90px] border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] outline-none text-sm resize-none"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const p = MOCK_PATIENTS_DATA.find(pt => pt.id === historyPatientId) || MOCK_PATIENTS_DATA[0];
                      triggerPrintForPatient(p);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    <Printer size={15} />
                    Imprimir Historial (B/N)
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsNewHistoryOpen(false)}
                      className="px-4 py-2 rounded-[8px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-[8px] text-sm font-medium text-white bg-[#1B4F8A] hover:bg-blue-800 transition-all shadow-sm cursor-pointer"
                    >
                      Guardar Historial
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 5. Modal Nuevo Presupuesto */}
      {isNewBudgetOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 print:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 dark:bg-slate-900/80 backdrop-blur-sm transition-opacity"
            onClick={() => setIsNewBudgetOpen(false)}
          />

          <div className="relative bg-white dark:bg-slate-900 rounded-[16px] shadow-2xl w-full max-w-xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <div className="p-1.5 bg-yellow-500 text-white rounded-[8px]">
                  <BadgeDollarSign size={18} />
                </div>
                Generar Nuevo Presupuesto Odontológico
              </h2>
              <button
                onClick={() => setIsNewBudgetOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1"
              >
                <X size={20} />
              </button>
            </div>

            {budgetSavedToast ? (
              <div className="p-8 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/30 text-[#27AE60] flex items-center justify-center mb-3">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Presupuesto emitido correctamente
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Total presupuestado: $ {totalBudget.toLocaleString("es-AR")}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSaveBudget} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Paciente <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={budgetPatientId}
                      onChange={(e) => setBudgetPatientId(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] outline-none text-sm"
                    >
                      {MOCK_PATIENTS_DATA.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.insurance})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Descuento (%)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={budgetDiscount}
                      onChange={(e) => setBudgetDiscount(Number(e.target.value) || 0)}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] outline-none text-sm"
                    />
                  </div>
                </div>

                {/* Add treatment row */}
                <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-[10px] border border-slate-200 dark:border-slate-700 space-y-2">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Agregar Prestación al Presupuesto
                  </span>
                  <div className="grid grid-cols-12 gap-2">
                    <input
                      type="text"
                      value={newItemTooth}
                      onChange={(e) => setNewItemTooth(e.target.value)}
                      placeholder="Pieza (16)"
                      className="col-span-3 px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs outline-none"
                    />
                    <input
                      type="text"
                      value={newItemProc}
                      onChange={(e) => setNewItemProc(e.target.value)}
                      placeholder="Tratamiento (ej. Implante, Corona, Limpieza...)"
                      className="col-span-5 px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs outline-none"
                    />
                    <input
                      type="number"
                      value={newItemPrice}
                      onChange={(e) => setNewItemPrice(e.target.value)}
                      placeholder="Importe $"
                      className="col-span-3 px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddBudgetItem}
                      className="col-span-1 flex items-center justify-center bg-[#1B4F8A] hover:bg-blue-800 text-white rounded-[8px] transition-colors cursor-pointer"
                      title="Agregar ítem"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                {/* Items table */}
                <div className="border border-slate-200 dark:border-slate-800 rounded-[10px] overflow-hidden">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 uppercase">
                      <tr>
                        <th className="py-2 px-3 w-16">Pieza</th>
                        <th className="py-2 px-3">Prestación</th>
                        <th className="py-2 px-3 text-right w-28">Importe</th>
                        <th className="py-2 px-2 w-10"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {budgetItems.map((item) => (
                        <tr key={item.id}>
                          <td className="py-2 px-3 font-bold text-[#1B4F8A] dark:text-blue-400">{item.tooth}</td>
                          <td className="py-2 px-3 text-slate-800 dark:text-slate-200">{item.procedure}</td>
                          <td className="py-2 px-3 text-right font-semibold text-slate-800 dark:text-slate-200">
                            $ {item.price.toLocaleString("es-AR")}
                          </td>
                          <td className="py-2 px-2 text-center">
                            <button
                              type="button"
                              onClick={() => handleRemoveBudgetItem(item.id)}
                              className="text-slate-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {budgetItems.length === 0 && (
                        <tr>
                          <td colSpan={4} className="py-4 text-center text-slate-400 italic">
                            Sin prestaciones cargadas. Agregá un tratamiento arriba.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Totals */}
                <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/80 px-4 py-3 rounded-[10px] border border-slate-200 dark:border-slate-700">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Subtotal: $ {subtotal.toLocaleString("es-AR")}
                    {budgetDiscount > 0 && ` • Desc. ${budgetDiscount}%`}
                  </div>
                  <div className="text-base font-bold text-[#27AE60]">
                    Total: $ {totalBudget.toLocaleString("es-AR")}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={budgetItems.length === 0}
                      onClick={handleWhatsAppFromQuickBudget}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-xs font-semibold bg-green-50 dark:bg-green-900/30 text-[#27AE60] border border-green-200 dark:border-green-800 hover:bg-green-100 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      <Send size={14} />
                      Enviar por WhatsApp
                    </button>
                    <button
                      type="button"
                      disabled={budgetItems.length === 0}
                      onClick={handlePrintFromQuickBudget}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      <Printer size={14} />
                      Imprimir (B/N)
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsNewBudgetOpen(false)}
                      className="px-4 py-2 rounded-[8px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={budgetItems.length === 0}
                      className="px-5 py-2 rounded-[8px] text-sm font-medium text-white bg-[#27AE60] hover:bg-green-600 disabled:opacity-50 transition-all shadow-sm cursor-pointer"
                    >
                      Emitir Presupuesto
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Hoja de Impresión Blanco y Negro del Presupuesto desde Dashboard */}
      {isNewBudgetOpen && (() => {
        const p = MOCK_PATIENTS_DATA.find(pt => pt.id === budgetPatientId) || MOCK_PATIENTS_DATA[0];
        return (
          <div id="budget-print-sheet" className="hidden print:block bg-white text-black p-6 font-sans text-xs leading-snug">
            <div className="border-b-2 border-black pb-3 mb-4 flex justify-between items-start">
              <div>
                <h1 className="text-lg font-bold uppercase tracking-wide text-black">
                  Presupuesto Odontológico
                </h1>
                <p className="text-[11px] text-black mt-0.5">
                  Consultorio Odontológico — Detalle de Tratamientos y Aranceles
                </p>
              </div>
              <div className="text-right text-[11px]">
                <p><strong>Fecha de Emisión:</strong> {new Date().toLocaleDateString("es-AR")}</p>
                <p><strong>Validez:</strong> 15 días</p>
              </div>
            </div>

            <div className="border border-black p-3 mb-4 grid grid-cols-3 gap-y-1.5 gap-x-4 text-[11px]">
              <div><strong>Paciente:</strong> {p.name}</div>
              <div><strong>DNI:</strong> {p.dni}</div>
              <div><strong>Teléfono:</strong> {p.phone}</div>
              <div><strong>Cobertura:</strong> {p.insurance}</div>
              <div><strong>N° Afiliado:</strong> {p.affiliateNumber}</div>
              <div><strong>Profesional:</strong> Dr. Ricardo Pérez</div>
            </div>

            <div className="border border-black p-3 mb-6">
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
                Prestaciones Presupuestadas
              </h2>
              <table className="w-full border-collapse text-[11px]">
                <thead>
                  <tr className="border-b border-black text-left">
                    <th className="py-1 pr-2 w-24">Pieza</th>
                    <th className="py-1 px-2">Prestación / Tratamiento</th>
                    <th className="py-1 pl-2 text-right w-32">Importe</th>
                  </tr>
                </thead>
                <tbody>
                  {budgetItems.map((item) => (
                    <tr key={item.id} className="border-b border-black/30">
                      <td className="py-1.5 pr-2 font-bold">{item.tooth}</td>
                      <td className="py-1.5 px-2">{item.procedure}</td>
                      <td className="py-1.5 pl-2 text-right font-semibold">$ {item.price.toLocaleString("es-AR")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="border-t-2 border-black mt-3 pt-2 flex justify-between items-center text-xs">
                <div>
                  Subtotal: $ {subtotal.toLocaleString("es-AR")}
                  {budgetDiscount > 0 && ` • Descuento aplicado: ${budgetDiscount}%`}
                </div>
                <div className="text-sm font-bold">
                  TOTAL PRESUPUESTADO: $ {totalBudget.toLocaleString("es-AR")}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-12 pt-8 mt-6 text-center text-[11px]">
              <div className="border-t border-black pt-1.5 mx-8">
                Firma y Sello del Profesional Odontólogo
              </div>
              <div className="border-t border-black pt-1.5 mx-8">
                Conformidad del Paciente — Firma y Aclaración
              </div>
            </div>
          </div>
        );
      })()}

      {/* Hoja de Impresión Blanco y Negro desde Dashboard */}
      {patientToPrint && (
        <OdontogramPrintSheet
          teeth={buildTeethForPatient(patientToPrint)}
          isPediatric={false}
          patient={patientToPrint}
        />
      )}
    </>
  );
}
