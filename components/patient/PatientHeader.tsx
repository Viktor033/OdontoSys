import React from "react";
import { Phone, Mail, Calendar, Plus, FileText, DollarSign, Sparkles, AlertTriangle, Printer } from "lucide-react";
import { PatientRecord } from "../odontogram/OdontogramPrintSheet";

interface PatientHeaderProps {
  patient?: PatientRecord;
  onPrint?: () => void;
  onOpenTab?: (tabId: string) => void;
}

export default function PatientHeader({ patient, onPrint, onOpenTab }: PatientHeaderProps) {
  const name = patient?.name || "María González";
  const initials = name.split(" ").map(n => n[0]).join("").substring(0, 2);
  const age = patient?.age || 38;
  const gender = patient?.gender || "Femenino";
  const insurance = patient?.insurance || "OSDE 310";
  const affiliateNumber = patient?.affiliateNumber || "61-28456123-01";
  const phone = patient?.phone || "11 5432-8910";
  const email = patient?.email || "maria.gonzalez@email.com";
  const allergies = patient?.allergies || "Penicilina";
  const nextAppt = patient?.nextAppt || "28 May 2026 - 15:30 hs";

  return (
    <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm shrink-0 sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Breadcrumb */}
        <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-4">
          <span className="hover:text-[#1B4F8A] cursor-pointer">Pacientes</span>
          <span className="mx-2">/</span>
          <span className="text-slate-800 dark:text-slate-200 font-medium">{name}</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          {/* Main Info */}
          <div className="flex items-start gap-4 sm:gap-6">
            <div className="w-16 h-16 rounded-full bg-[#1B4F8A] text-white flex items-center justify-center text-2xl font-bold shrink-0">
              {initials}
            </div>
            
            <div>
              <div className="flex items-center gap-3 mb-1 flex-wrap">
                <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{name}</h1>
                <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-green-100 text-[#27AE60] uppercase tracking-wider">
                  Activo
                </span>
                <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-blue-100 text-[#2E86C1] uppercase tracking-wider">
                  En Tratamiento
                </span>
                <div className="relative group">
                  <span className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-full bg-red-100 text-[#E74C3C] uppercase tracking-wider cursor-help">
                    <AlertTriangle size={12} />
                    Alerta Médica
                  </span>
                  <div className="absolute left-0 top-full mt-2 w-48 p-2 bg-white dark:bg-slate-800 border border-red-200 dark:border-red-800 shadow-lg rounded-[8px] text-xs text-slate-700 dark:text-slate-200 hidden group-hover:block z-50">
                    <strong className="text-red-600 block mb-1">Alergias:</strong>
                    {allergies}
                  </div>
                </div>
              </div>
              
              <div className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-4 flex-wrap mb-2">
                <span>DNI {patient?.dni || "28.456.123"}</span>
                <span>{age} años</span>
                <span>{gender}</span>
                <span className="flex items-center gap-1">
                  <span className="font-semibold">{insurance}</span> ({affiliateNumber})
                </span>
              </div>

              <div className="flex items-center gap-4 text-sm mt-3">
                <a href={`https://wa.me/549${phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-slate-500 hover:text-[#27AE60] transition-colors">
                  <Phone size={16} />
                  +54 9 {phone}
                </a>
                <a href={`mailto:${email}`} className="flex items-center gap-1.5 text-slate-500 hover:text-[#2E86C1] transition-colors">
                  <Mail size={16} />
                  {email}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Actions & Next Appt */}
          <div className="flex flex-col items-start lg:items-end gap-4">
            <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[10px] px-4 py-2 flex items-center gap-3 w-full lg:w-auto">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/40 text-[#1B4F8A] dark:text-blue-400 rounded-[8px]">
                <Calendar size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider">Próximo Turno</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{nextAppt}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 w-full lg:w-auto">
              {onPrint && (
                <button
                  onClick={onPrint}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[8px] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm cursor-pointer"
                >
                  <Printer size={16} className="text-slate-600 dark:text-slate-300" />
                  Imprimir Historial (B/N)
                </button>
              )}
              <button
                onClick={() => onOpenTab?.("turnos")}
                className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[8px] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition-colors shadow-sm cursor-pointer"
              >
                <Plus size={16} className="text-[#2E86C1]" />
                Turno
              </button>
              <button
                onClick={() => onOpenTab?.("presupuestos")}
                className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[8px] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition-colors shadow-sm cursor-pointer"
              >
                <DollarSign size={16} className="text-yellow-600" />
                Presupuesto y Cuotas
              </button>
              <button
                onClick={() => onOpenTab?.("ia")}
                className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 rounded-[8px] text-sm font-medium text-[#1B4F8A] dark:text-blue-300 hover:bg-blue-100 transition-colors shadow-sm cursor-pointer"
              >
                <Sparkles size={16} />
                Consultar IA
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
