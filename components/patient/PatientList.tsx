"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Plus, Filter, Phone, UserPlus, Printer, FileText, Trash2, AlertTriangle, X, CheckCircle2 } from "lucide-react";
import NewPatientModal from "./NewPatientModal";
import OdontogramPrintSheet, { MOCK_PATIENTS_DATA, PatientRecord, buildTeethForPatient } from "../odontogram/OdontogramPrintSheet";

export default function PatientList() {
  const [patients, setPatients] = useState<PatientRecord[]>(MOCK_PATIENTS_DATA);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [patientToPrint, setPatientToPrint] = useState<PatientRecord | null>(MOCK_PATIENTS_DATA[0]);
  const [patientToDelete, setPatientToDelete] = useState<PatientRecord | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.dni.includes(searchTerm) ||
    (p.phone && p.phone.includes(searchTerm))
  );

  const handleConfirmDelete = () => {
    if (!patientToDelete) return;
    const removedName = patientToDelete.name;
    setPatients(prev => prev.filter(p => p.id !== patientToDelete.id));
    setPatientToDelete(null);
    setToast(`Paciente "${removedName}" eliminado correctamente del directorio.`);
    setTimeout(() => setToast(null), 3500);
  };

  const handlePrintPatient = (patient: PatientRecord) => {
    setPatientToPrint(patient);
    setTimeout(() => {
      window.print();
    }, 80);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "activo":
        return <span className="px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-bold rounded-md uppercase">Activo</span>;
      case "tratamiento":
        return <span className="px-2 py-1 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 text-xs font-bold rounded-md uppercase">En Tratamiento</span>;
      case "inactivo":
        return <span className="px-2 py-1 bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 text-xs font-bold rounded-md uppercase">Inactivo</span>;
      default:
        return null;
    }
  };

  const getAvatarColor = (name: string) => {
    const colors = ["bg-[#1B4F8A]", "bg-[#2E86C1]", "bg-[#27AE60]", "bg-purple-600", "bg-orange-500"];
    const index = name.length % colors.length;
    return colors[index];
  };

  return (
    <>
      <div className="flex flex-col h-full gap-6 print:hidden">
        
        {/* Header & Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-900 p-5 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Directorio de Pacientes</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Gestiona historias clínicas, odontogramas, presupuestos y turnos</p>
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-[#1B4F8A] text-white px-5 py-2.5 rounded-[10px] text-sm font-medium hover:bg-blue-800 transition-all shadow-sm w-full sm:w-auto justify-center"
          >
            <UserPlus size={18} />
            Nuevo Paciente
          </button>
        </div>

        {toast && (
          <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 px-4 py-3 rounded-[10px] flex items-center justify-between text-xs font-semibold shrink-0 animate-in fade-in duration-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#27AE60] shrink-0" />
              <span>{toast}</span>
            </div>
            <button onClick={() => setToast(null)}>
              <X size={14} />
            </button>
          </div>
        )}

      {/* Filters & Table Container */}
      <div className="flex flex-col flex-1 bg-white dark:bg-slate-900 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
        
        {/* Search & Filters */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-50/50 dark:bg-slate-900/50 shrink-0">
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] text-sm focus:ring-[#2E86C1] focus:border-[#2E86C1] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 transition-colors outline-none"
              placeholder="Buscar por nombre, DNI o teléfono..."
            />
          </div>

          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors w-full md:w-auto justify-center">
            <Filter size={16} />
            Filtros Avanzados
          </button>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-x-auto overflow-y-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead className="bg-slate-50 dark:bg-slate-900/80 sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Paciente</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Contacto</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Obra Social</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">ÚltimaPrestación / Historial</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredPatients.map((patient) => {
                const avatar = patient.name.split(" ").map(n => n[0]).join("").substring(0, 2);
                const latestEntry = patient.clinicalHistory[0];
                return (
                  <tr key={patient.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group">
                    <td className="px-6 py-4">
                      <Link href={`/pacientes/${patient.id}`} className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 ${getAvatarColor(patient.name)}`}>
                          {avatar}
                        </div>
                        <div>
                          <div className="font-semibold text-sm text-slate-800 dark:text-slate-200 group-hover:text-[#2E86C1] transition-colors">
                            {patient.name}
                          </div>
                          <div className="text-xs text-slate-400">DNI {patient.dni}</div>
                        </div>
                      </Link>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="p-1.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full">
                          <Phone size={13} />
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">{patient.phone}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                      <span className="font-medium text-slate-700 dark:text-slate-300">{patient.insurance}</span>
                      <span className="block text-xs text-slate-400">{patient.affiliateNumber}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 max-w-xs">
                      {latestEntry ? (
                        <div>
                          <span className="font-medium text-slate-800 dark:text-slate-200 block truncate">
                            {latestEntry.procedure}
                          </span>
                          <span className="text-xs text-slate-400">
                            {latestEntry.date} • {patient.clinicalHistory.length} registros
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 italic">Sin historial</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(patient.status || "activo")}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/pacientes/${patient.id}`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-[8px] transition-colors"
                          title="Ver Ficha e Historial"
                        >
                          <FileText size={14} />
                          Historial
                        </Link>
                        <button
                          onClick={() => handlePrintPatient(patient)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-[8px] transition-colors cursor-pointer"
                          title="Imprimir Historial Clínico y Odontograma en Blanco y Negro"
                        >
                          <Printer size={14} />
                          Imprimir
                        </button>
                        <button
                          onClick={() => setPatientToDelete(patient)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-[8px] transition-colors cursor-pointer"
                          title="Eliminar paciente"
                        >
                          <Trash2 size={14} />
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Info */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-sm text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 shrink-0">
          <span>Mostrando {filteredPatients.length} de {patients.length} pacientes</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 rounded-[6px] hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50">Anterior</button>
            <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 rounded-[6px] hover:bg-slate-50 dark:hover:bg-slate-800">Siguiente</button>
          </div>
        </div>

      </div>
    </div>
    
    <NewPatientModal 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)} 
    />

    {/* Modal de Confirmación para Eliminar Paciente */}
    {patientToDelete && (
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs z-[300] flex items-center justify-center p-4 print:hidden"
        onClick={() => setPatientToDelete(null)}
      >
        <div
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[16px] shadow-2xl max-w-sm w-full p-6 relative flex flex-col items-center text-center animate-in fade-in zoom-in-95 duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => setPatientToDelete(null)}
            className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X size={18} />
          </button>

          <div className="w-14 h-14 rounded-full bg-red-100 dark:bg-red-900/30 text-[#E74C3C] flex items-center justify-center mb-4">
            <AlertTriangle size={30} />
          </div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">
            ¿Eliminar paciente?
          </h3>

          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            Estás por eliminar a <strong className="text-slate-800 dark:text-slate-200">{patientToDelete.name}</strong> (DNI {patientToDelete.dni}) del directorio.
          </p>

          <div className="flex items-center gap-3 w-full">
            <button
              onClick={() => setPatientToDelete(null)}
              className="flex-1 py-2.5 px-4 rounded-[10px] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-semibold text-sm transition-colors cursor-pointer"
            >
              Cancelar
            </button>
            <button
              onClick={handleConfirmDelete}
              className="flex-1 py-2.5 px-4 rounded-[10px] bg-[#E74C3C] hover:bg-red-600 text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer"
            >
              Sí, eliminar
            </button>
          </div>
        </div>
      </div>
    )}

    {/* Print Sheet for Selected Patient */}
    <OdontogramPrintSheet
      teeth={buildTeethForPatient(patientToPrint)}
      isPediatric={false}
      patient={patientToPrint}
    />
  </>
  );
}
