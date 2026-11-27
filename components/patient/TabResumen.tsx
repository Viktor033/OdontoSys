"use client";

import React, { useState, useEffect } from "react";
import MiniOdontogram from "./MiniOdontogram";
import { Save, CheckCircle, AlertTriangle } from "lucide-react";

export default function TabResumen() {
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  const [formData, setFormData] = useState({
    dni: "32.456.789",
    birthdate: "1992-04-15",
    address: "Av. Libertador 1234, CABA",
    occupation: "Diseñadora",
    allergies: "Penicilina, Látex",
    medication: "Levotiroxina 50mg",
    chronic: "Hipotiroidismo",
  });

  // Mock auto-save
  useEffect(() => {
    setSaveStatus("saving");
    const timerId = setTimeout(() => {
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 2000);
    }, 1000);
    return () => clearTimeout(timerId);
  }, [formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Columna Izquierda (60%) */}
      <div className="w-full lg:w-[60%] flex flex-col gap-6">
        {/* Formulario Datos */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[12px] p-5">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Datos Personales</h2>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
              {saveStatus === "saving" && <><Save size={14} className="animate-pulse" /> Guardando...</>}
              {saveStatus === "saved" && <><CheckCircle size={14} className="text-[#27AE60]" /> Guardado ✓</>}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">DNI</label>
              <input type="text" name="dni" value={formData.dni} onChange={handleChange} className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-[8px] px-3 py-2 text-sm focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Fecha Nacimiento</label>
              <input type="date" name="birthdate" value={formData.birthdate} onChange={handleChange} className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-[8px] px-3 py-2 text-sm focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Dirección</label>
              <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-[8px] px-3 py-2 text-sm focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Ocupación</label>
              <input type="text" name="occupation" value={formData.occupation} onChange={handleChange} className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-[8px] px-3 py-2 text-sm focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all" />
            </div>
          </div>
        </div>

        {/* Antecedentes Médicos */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[12px] p-5">
          <h2 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-5 flex items-center gap-2">
            Antecedentes Médicos
            {formData.allergies && (
              <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-red-100 dark:bg-red-900/30 text-[#E74C3C] uppercase">Alerta Activa</span>
            )}
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-red-500 mb-1 flex items-center gap-1">
                <AlertTriangle size={12} /> Alergias
              </label>
              <input type="text" name="allergies" value={formData.allergies} onChange={handleChange} className="w-full border border-red-200 dark:border-red-800/60 bg-red-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-[8px] px-3 py-2 text-sm focus:ring-1 focus:ring-red-400 focus:border-red-400 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Medicación Actual</label>
              <textarea name="medication" value={formData.medication} onChange={handleChange} rows={2} className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-[8px] px-3 py-2 text-sm focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all resize-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Enfermedades Crónicas</label>
              <input type="text" name="chronic" value={formData.chronic} onChange={handleChange} className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-[8px] px-3 py-2 text-sm focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none transition-all" />
            </div>
          </div>
        </div>
      </div>

      {/* Columna Derecha (40%) */}
      <div className="w-full lg:w-[40%] flex flex-col gap-6">
        {/* Mini Odontograma */}
        <div>
          <h2 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider">Estado Bucal</h2>
          <MiniOdontogram />
        </div>

        {/* Resumen Tratamientos */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[12px] p-5 flex-1">
          <h2 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-4 uppercase tracking-wider">Actividad Reciente</h2>
          
          <div className="space-y-4">
            <div className="border-l-2 border-[#2E86C1] pl-3">
              <p className="text-xs font-semibold text-[#2E86C1] dark:text-slate-300 uppercase">Tratamiento Activo</p>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-100 mt-0.5">Tratamiento de Conducto (Pza 4.6)</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Progreso: 1 de 3 sesiones completadas</p>
            </div>
            
            <div className="border-l-2 border-[#27AE60] pl-3">
              <p className="text-xs font-semibold text-[#27AE60] uppercase">Última Visita</p>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-100 mt-0.5">02 May 2026</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Limpieza y evaluación general. Se indica caries incipiente en 1.4.</p>
            </div>
            
            <div className="border-l-2 border-slate-300 dark:border-slate-700 pl-3">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Próxima Cita</p>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-100 mt-0.5">18 May 2026 - 15:30</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Sesión 2 Endodoncia (Pza 4.6)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
