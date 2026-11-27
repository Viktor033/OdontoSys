"use client";

import React, { useState } from "react";
import { X, CalendarDays, Clock, User, FileText } from "lucide-react";
import { loadClinicAppointments, saveClinicAppointments, ClinicAppointment } from "../finance/clinicFinanceStore";
import { MOCK_PATIENTS_DATA } from "../odontogram/OdontogramPrintSheet";

interface NewAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewAppointmentModal({ isOpen, onClose }: NewAppointmentModalProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [patientName, setPatientName] = useState(MOCK_PATIENTS_DATA[0].name);
  const [dayIdx, setDayIdx] = useState(1);
  const [hour, setHour] = useState(12);
  const [type, setType] = useState<ClinicAppointment["type"]>("consulta");
  const [totalCost, setTotalCost] = useState("40000");
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const TYPE_TITLES: Record<ClinicAppointment["type"], string> = {
    consulta: "Consulta Inicial / Revisión",
    tratamiento: "Endodoncia / Restauración",
    cirugia: "Cirugía / Implante",
    control: "Control de Ortodoncia",
    prevencion: "Limpieza / Prevención",
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      const current = loadClinicAppointments();
      const foundPatient = MOCK_PATIENTS_DATA.find(p => p.name.toLowerCase() === patientName.toLowerCase());
      const newAppt: ClinicAppointment = {
        id: Date.now(),
        dayIdx,
        time: `${hour.toString().padStart(2, "0")}:00`,
        hour,
        duration: 60,
        title: TYPE_TITLES[type],
        patientId: foundPatient?.id || 1,
        patient: patientName.trim() || "Paciente",
        type,
        attendanceStatus: "PENDIENTE",
        paymentMode: "SIN_COBRO",
        totalCost: Number(totalCost) || 40000,
        amountPaid: 0,
        installmentsCount: 1,
        paymentMethod: "Transferencia",
        paymentRef: "",
        notes,
      };
      saveClinicAppointments([...current, newAppt]);
      setIsSaving(false);
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-slate-900/40 dark:bg-slate-900/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative bg-white dark:bg-slate-900 rounded-[16px] shadow-2xl w-full max-w-md flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
        
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <div className="p-1.5 bg-[#1B4F8A] text-white rounded-[8px]">
              <CalendarDays size={18} />
            </div>
            Agendar Nuevo Turno
          </h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-4">
          
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Paciente <span className="text-red-500">*</span></label>
            <div className="relative">
              <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                required
                list="patients-list"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Buscar o escribir paciente..."
                className="w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all text-sm"
              />
              <datalist id="patients-list">
                {MOCK_PATIENTS_DATA.map(p => (
                  <option key={p.id} value={p.name} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5 relative">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Día de la Semana <span className="text-red-500">*</span></label>
              <select
                value={dayIdx}
                onChange={(e) => setDayIdx(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] outline-none text-sm"
              >
                <option value={0}>Lunes</option>
                <option value={1}>Martes</option>
                <option value={2}>Miércoles</option>
                <option value={3}>Jueves</option>
                <option value={4}>Viernes</option>
              </select>
            </div>
            <div className="space-y-1.5 relative">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Hora <span className="text-red-500">*</span></label>
              <select
                value={hour}
                onChange={(e) => setHour(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] outline-none text-sm"
              >
                {[9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(h => (
                  <option key={h} value={h}>{h}:00 hs</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Tipo de Práctica <span className="text-red-500">*</span></label>
              <select
                required
                value={type}
                onChange={(e) => setType(e.target.value as ClinicAppointment["type"])}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] outline-none text-sm"
              >
                <option value="consulta">Consulta Inicial / Revisión</option>
                <option value="tratamiento">Tratamiento / Endodoncia</option>
                <option value="cirugia">Cirugía / Extracción / Implante</option>
                <option value="control">Control de Ortodoncia</option>
                <option value="prevencion">Limpieza / Prevención</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Valor del Turno ($)</label>
              <input
                type="number"
                value={totalCost}
                onChange={(e) => setTotalCost(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] outline-none text-sm font-semibold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Motivo o Notas Internas</label>
            <div className="relative">
              <FileText size={16} className="absolute left-3 top-3 text-slate-400" />
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej. El paciente refiere dolor agudo..."
                className="w-full pl-9 pr-3 py-2 min-h-[70px] border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all text-sm resize-none"
              />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button 
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-[8px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              disabled={isSaving}
              className={`px-5 py-2 rounded-[8px] text-sm font-medium text-white transition-all shadow-sm flex items-center gap-2
                ${isSaving ? 'bg-[#1B4F8A]/70 cursor-not-allowed' : 'bg-[#1B4F8A] hover:bg-blue-800 hover:shadow-md'}`}
            >
              {isSaving ? "Agendando..." : "Confirmar Turno"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
