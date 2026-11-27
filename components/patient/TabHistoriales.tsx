import React, { useState } from "react";
import { FileText, Download, Plus, Clock, Printer } from "lucide-react";
import { PatientRecord } from "../odontogram/OdontogramPrintSheet";

export default function TabHistoriales({ patient, onPrint }: { patient?: PatientRecord; onPrint?: () => void }) {
  const [newNote, setNewNote] = useState("");
  const [customNotes, setCustomNotes] = useState<
    { date: string; tooth?: string; type?: string; procedure: string; professional: string; notes: string }[]
  >([]);

  const baseHistory = patient?.clinicalHistory || [
    { date: "15/05/2026", tooth: "16", type: "Procedimiento", procedure: "Obturación compuesta (Oclusal-Mesial)", professional: "Dr. Ricardo Pérez", notes: "Resina A2 fotocurable con aislamiento absoluto." },
    { date: "02/05/2026", tooth: "General", type: "Prevención", procedure: "Limpieza ultrasónica y profilaxis", professional: "Dra. Lucía Méndez", notes: "Tartrectomía completa ambos maxilares + topicación con flúor." },
  ];

  const allHistory = [...customNotes, ...baseHistory];

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    setCustomNotes([
      {
        date: new Date().toLocaleDateString("es-AR"),
        tooth: "General",
        type: "Evolución",
        procedure: "Nota de Evolución Clínica",
        professional: "Dr. Ricardo Pérez",
        notes: newNote.trim(),
      },
      ...customNotes,
    ]);
    setNewNote("");
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Notas Clínicas */}
      <div className="w-full lg:w-[60%] flex flex-col gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[12px] p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Nueva Nota Clínica</h2>
            {onPrint && (
              <button
                onClick={onPrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
              >
                <Printer size={14} />
                Imprimir Historial Completo (B/N)
              </button>
            )}
          </div>
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Escribir evolución, hallazgos o notas clínicas. Una vez guardada no podrá ser editada..."
            className="w-full flex-1 min-h-[100px] p-3 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-[10px] text-sm focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none resize-none mb-4"
          />
          <div className="flex justify-end">
            <button 
              onClick={handleAddNote}
              className={`px-6 py-2 rounded-[8px] text-sm font-medium transition-colors ${newNote.trim() ? 'bg-[#1B4F8A] text-white hover:bg-blue-800 cursor-pointer' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'}`}
              disabled={!newNote.trim()}
            >
              Firmar y Guardar
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[12px] p-5 flex-1 overflow-y-auto">
          <h2 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-5 flex items-center gap-2">
            <Clock size={18} className="text-[#2E86C1]"/>
            Registro Cronológico — {patient?.name || "María González"}
          </h2>
          <div className="space-y-6">
            {allHistory.map((h, idx) => (
              <div key={idx} className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-700">
                <div className="absolute w-3 h-3 bg-[#2E86C1] rounded-full -left-[7px] top-1 border-2 border-white dark:border-slate-900"></div>
                <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                    {h.date} {h.tooth ? `• Pieza ${h.tooth}` : ""} — {h.procedure}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded uppercase tracking-wider">
                    {h.type || "Evolución"}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-2">{h.notes}</p>
                <div className="text-xs font-medium text-slate-400 italic">Firmado por: {h.professional}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Documentos Generados */}
      <div className="w-full lg:w-[40%] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[12px] p-0 flex flex-col overflow-hidden">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center shrink-0">
          <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Documentos Formales</h2>
          {onPrint && (
            <button
              onClick={onPrint}
              className="p-1.5 bg-[#2E86C1] text-white rounded-md hover:bg-blue-600 transition-colors cursor-pointer"
              title="Imprimir Historia Clínica"
            >
              <Printer size={16} />
            </button>
          )}
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          <div
            onClick={onPrint}
            className="flex items-center justify-between p-3 border border-slate-100 dark:border-slate-800 rounded-[10px] hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm transition-all mb-2 group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-[#1B4F8A] dark:text-blue-400 rounded-[8px]">
                <FileText size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Historia Clínica + Último Odontograma</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Hoja Oficial Blanco y Negro • A4</p>
              </div>
            </div>
            <span className="p-2 text-slate-400 group-hover:text-[#1B4F8A] dark:group-hover:text-blue-400 transition-colors">
              <Printer size={18} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
