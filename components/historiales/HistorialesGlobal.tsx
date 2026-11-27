"use client";

import React, { useState } from "react";
import { Search, Filter, CalendarDays, User, Eye, Printer } from "lucide-react";
import Link from "next/link";
import OdontogramPrintSheet, { MOCK_PATIENTS_DATA, PatientRecord, buildTeethForPatient } from "../odontogram/OdontogramPrintSheet";

export default function HistorialesGlobal() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("Todos los Doctores");
  const [patientToPrint, setPatientToPrint] = useState<PatientRecord | null>(MOCK_PATIENTS_DATA[0]);

  const allEntries = MOCK_PATIENTS_DATA.flatMap(patient =>
    patient.clinicalHistory.map((entry, idx) => ({
      id: `${patient.id}-${idx}`,
      patient,
      date: entry.date,
      tooth: entry.tooth || "General",
      type: entry.type || "Evolución",
      procedure: entry.procedure,
      doctor: entry.professional,
      content: entry.notes,
    }))
  );

  const filteredNotes = allEntries.filter(note => {
    const matchesSearch =
      note.patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.procedure.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.doctor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDoctor =
      selectedDoctor === "Todos los Doctores" || note.doctor === selectedDoctor;
    return matchesSearch && matchesDoctor;
  });

  const handlePrintPatient = (patient: PatientRecord) => {
    setPatientToPrint(patient);
    setTimeout(() => {
      window.print();
    }, 80);
  };

  const getTypeStyle = (type: string) => {
    switch (type) {
      case "Evolución": return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
      case "Procedimiento": return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
      case "Cirugía": return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
      case "Diagnóstico": return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400";
      case "Prevención": return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
      default: return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
    }
  };

  return (
    <>
      <div className="flex flex-col h-full gap-6 print:hidden">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-900 p-5 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm transition-colors shrink-0">
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Registro Global de Historiales Clínicos</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Busca, revisa e imprime la historia clínica y el último odontograma de cada paciente.</p>
          </div>
          
          <button
            onClick={() => handlePrintPatient(patientToPrint || MOCK_PATIENTS_DATA[0])}
            className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-5 py-2.5 rounded-[10px] text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shadow-sm border border-slate-200 dark:border-slate-700 w-full sm:w-auto justify-center cursor-pointer"
          >
            <Printer size={18} />
            Imprimir Último Seleccionado (B/N)
          </button>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col flex-1 bg-white dark:bg-slate-900 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
          
          {/* Search & Filters */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-50/50 dark:bg-slate-900/50 shrink-0">
            <div className="relative w-full md:w-[450px]">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-slate-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] text-sm focus:ring-[#2E86C1] focus:border-[#2E86C1] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 transition-colors outline-none"
                placeholder="Buscar nota por contenido, paciente o doctor..."
              />
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              <select
                value={selectedDoctor}
                onChange={(e) => setSelectedDoctor(e.target.value)}
                className="px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 outline-none"
              >
                <option>Todos los Doctores</option>
                <option>Dr. Ricardo Pérez</option>
                <option>Dra. Lucía Méndez</option>
                <option>Dr. Martín Gómez</option>
              </select>
              
              <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap">
                <Filter size={16} />
                Más Filtros
              </button>
            </div>
          </div>

          {/* Timeline / List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50/30 dark:bg-slate-900/20">
            <div className="max-w-4xl mx-auto space-y-6">
              
              {filteredNotes.map((note) => (
                <div key={note.id} className="group flex flex-col sm:flex-row gap-4 p-5 bg-white dark:bg-slate-900 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
                  
                  {/* Date & Type Col */}
                  <div className="sm:w-48 shrink-0 flex flex-col gap-2 border-b sm:border-b-0 sm:border-r border-slate-100 dark:border-slate-800 pb-3 sm:pb-0 sm:pr-4">
                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                      <CalendarDays size={16} className="text-[#1B4F8A] dark:text-blue-400" />
                      <span className="text-sm font-semibold">{note.date}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-2.5 py-1 rounded-[6px] text-xs font-bold uppercase tracking-wide inline-block ${getTypeStyle(note.type)}`}>
                        {note.type}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Pieza: {note.tooth}
                      </span>
                    </div>
                  </div>

                  {/* Content Col */}
                  <div className="flex-1 flex flex-col gap-2">
                    <div className="flex justify-between items-start gap-2">
                      <Link href={`/pacientes/${note.patient.id}`} className="group/link flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[#1B4F8A]/10 dark:bg-blue-900/30 text-[#1B4F8A] dark:text-blue-400 flex items-center justify-center">
                          <User size={14} />
                        </div>
                        <div>
                          <span className="font-bold text-slate-800 dark:text-slate-200 group-hover/link:text-[#2E86C1] transition-colors block">
                            {note.patient.name}
                          </span>
                          <span className="text-xs text-slate-400">DNI {note.patient.dni} • {note.patient.insurance}</span>
                        </div>
                      </Link>
                      
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handlePrintPatient(note.patient)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-[8px] transition-colors cursor-pointer"
                          title="Imprimir Historial Clínico y Odontograma (B/N)"
                        >
                          <Printer size={14} />
                          Imprimir Historial
                        </button>
                        <Link
                          href={`/pacientes/${note.patient.id}`}
                          className="p-1.5 text-slate-400 hover:text-[#1B4F8A] dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-[6px] transition-colors"
                          title="Ver ficha completa"
                        >
                          <Eye size={18} />
                        </Link>
                      </div>
                    </div>
                    
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1">
                      {note.procedure}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {note.content}
                    </p>
                    
                    <div className="mt-2 text-xs font-medium text-slate-400 flex items-center gap-1">
                      Atendido por: <span className="text-slate-600 dark:text-slate-300">{note.doctor}</span>
                    </div>
                  </div>

                </div>
              ))}

            </div>
          </div>

        </div>
      </div>

      {/* Black & White Print Sheet */}
      <OdontogramPrintSheet
        teeth={buildTeethForPatient(patientToPrint)}
        isPediatric={false}
        patient={patientToPrint}
      />
    </>
  );
}
