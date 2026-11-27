"use client";

import React, { useState } from "react";
import { X, User, Phone, FileText, CalendarDays, Activity } from "lucide-react";

interface NewPatientModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewPatientModal({ isOpen, onClose }: NewPatientModalProps) {
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop overlay */}
      <div 
        className="fixed inset-0 bg-slate-900/40 dark:bg-slate-900/80 backdrop-blur-sm transition-opacity animate-in fade-in duration-300" 
        onClick={onClose}
      />
      
      {/* Slide-over panel */}
      <div className="relative bg-white dark:bg-slate-900 shadow-2xl w-full max-w-md h-full flex flex-col overflow-hidden animate-in slide-in-from-right duration-300 border-l border-slate-200 dark:border-slate-800">
        
        {/* Header con gradiente Premium */}
        <div className="px-6 py-6 bg-gradient-to-r from-[#1B4F8A] to-[#2E86C1] flex flex-col gap-4 relative overflow-hidden shrink-0">
          <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
            <User size={120} className="-mr-10 -mt-10 text-white" />
          </div>
          
          <div className="flex justify-between items-start relative z-10">
            <button 
              onClick={onClose}
              className="text-blue-100 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-1.5 backdrop-blur-sm"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-white">Alta de Paciente</h2>
            <p className="text-blue-100 text-sm mt-1">Completa los datos clínicos y personales del nuevo paciente.</p>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 bg-slate-50/30 dark:bg-slate-900/50">
          <div className="space-y-6">
            
            {/* Información Personal */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">Datos Personales</h3>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Nombres y Apellidos <span className="text-red-500">*</span></label>
                  <input type="text" required placeholder="Ej. Ana Clara Silva Gómez" className="w-full px-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all text-sm" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5 relative">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Documento (DNI) <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <FileText size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input type="text" required placeholder="Sin puntos" className="w-full pl-9 pr-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all text-sm" />
                    </div>
                  </div>
                  <div className="space-y-1.5 relative">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Fecha Nac.</label>
                    <div className="relative">
                      <CalendarDays size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input type="date" className="w-full pl-9 pr-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all text-sm" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contacto & Salud */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">Contacto y Salud</h3>
              <div className="space-y-4">
                <div className="space-y-1.5 relative">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Teléfono Móvil <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="tel" required placeholder="+54 9 11 1234-5678" className="w-full pl-9 pr-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all text-sm" />
                  </div>
                </div>
                <div className="space-y-1.5 relative">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Enfermedad Preexistente / Alergias</label>
                  <div className="relative">
                    <Activity size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="text" placeholder="Ej. Hipertensión, Alergia a Penicilina..." className="w-full pl-9 pr-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all text-sm" />
                  </div>
                </div>
              </div>
            </div>

            {/* Cobertura Médica */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">Cobertura Médica</h3>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Obra Social / Prepaga</label>
                  <select className="w-full px-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all text-sm">
                    <option value="">Seleccionar (o Particular)</option>
                    <option value="osde">OSDE</option>
                    <option value="swiss">Swiss Medical</option>
                    <option value="galeno">Galeno</option>
                    <option value="particular">Particular (Sin cobertura)</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">N° de Credencial / Afiliado</label>
                  <input type="text" placeholder="Ej. 123456789-01" className="w-full px-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all text-sm" />
                </div>
              </div>
            </div>

          </div>
        </form>

        {/* Footer actions */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-end gap-3 shrink-0">
          <button 
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-[8px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Cancelar
          </button>
          <button 
            type="submit"
            onClick={handleSave}
            disabled={isSaving}
            className={`px-6 py-2.5 rounded-[8px] text-sm font-medium text-white transition-all shadow-sm flex items-center gap-2
              ${isSaving ? 'bg-[#1B4F8A]/70 cursor-not-allowed' : 'bg-[#1B4F8A] hover:bg-blue-800 hover:shadow-md'}`}
          >
            {isSaving ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Guardando...
              </>
            ) : 'Crear Paciente'}
          </button>
        </div>

      </div>
    </div>
  );
}
