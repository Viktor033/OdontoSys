import React from "react";
import { ToothState, SurfaceKey } from "./types";
import { X, Sparkles, Clock } from "lucide-react";

interface ToothPanelProps {
  tooth: ToothState | null;
  onClose: () => void;
  onNotesChange: (notes: string) => void;
}

export default function ToothPanel({ tooth, onClose, onNotesChange }: ToothPanelProps) {
  if (!tooth) return null;

  const getToothName = (id: number) => {
    // Simplified logic for MVP
    if (id >= 11 && id <= 48) {
      const type = id % 10;
      if (type === 1 || type === 2) return "Incisivo";
      if (type === 3) return "Canino";
      if (type === 4 || type === 5) return "Premolar";
      if (type >= 6) return "Molar";
    }
    return "Diente";
  };

  const getSurfaceName = (key: SurfaceKey) => {
    const map: Record<SurfaceKey, string> = {
      occlusal: "Oclusal/Incisal",
      vestibular: "Vestibular",
      lingual: "Lingual/Palatino",
      mesial: "Mesial",
      distal: "Distal"
    };
    return map[key];
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "healthy": return "⚪";
      case "caries": return "🔴";
      case "filled": return "🔵";
      case "cleaning": return "🩵";
      case "fracture": return "🟠";
      case "sealant": return "🟢";
      default: return "⚪";
    }
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      healthy: "Sana",
      caries: "Caries",
      filled: "Obturación",
      cleaning: "Limpieza",
      fracture: "Fractura",
      sealant: "Sellante",
      present: "Sano / Presente",
      absent: "Falta / Ausente",
      extraction: "Extracción",
      implant: "Implante",
      crown: "Corona",
      endodontics: "Endodoncia",
      erupting: "En Erupción",
      mobility1: "Movilidad I",
      mobility2: "Movilidad II",
      mobility3: "Movilidad III",
    };
    return labels[status] || status;
  };

  return (
    <div className="fixed inset-y-0 right-0 w-80 bg-white dark:bg-slate-900 shadow-2xl border-l border-slate-200 dark:border-slate-800 z-50 transform transition-transform duration-300 flex flex-col">
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
        <div>
          <h2 className="text-lg font-bold text-[#1B4F8A] dark:text-blue-400">Pieza {tooth.id}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{getToothName(tooth.id)}</p>
        </div>
        <button onClick={onClose} className="p-2 text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Global Status */}
        <section>
          <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">Estado General</h3>
          <div className="bg-slate-50 dark:bg-slate-800 rounded-[10px] px-3 py-2.5 border border-slate-100 dark:border-slate-700 flex items-center justify-between text-sm">
            <span className="text-slate-600 dark:text-slate-300">Pieza completa:</span>
            <span className="font-semibold text-[#1B4F8A] dark:text-blue-400">{getStatusLabel(tooth.globalStatus)}</span>
          </div>
        </section>

        {/* Surfaces */}
        <section>
          <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wider">Estado por Caras</h3>
          <div className="bg-slate-50 dark:bg-slate-800 rounded-[10px] p-3 border border-slate-100 dark:border-slate-700 space-y-2">
            {(Object.keys(tooth.surfaces) as SurfaceKey[]).map(key => (
              <div key={key} className="flex items-center justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-300">{getSurfaceName(key)}:</span>
                <span className="font-medium text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  {getStatusIcon(tooth.surfaces[key])}
                  <span>{getStatusLabel(tooth.surfaces[key])}</span>
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* AI Section */}
        <section>
          <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wider flex items-center gap-2">
            🤖 Análisis IA
          </h3>
          <button className="w-full py-2 px-4 bg-blue-50 dark:bg-blue-900/30 text-[#1B4F8A] dark:text-blue-300 border border-blue-100 dark:border-blue-800 rounded-[10px] text-sm font-medium flex items-center justify-center gap-2 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">
            <Sparkles size={16} />
            Consultar OdontoAI
          </button>
        </section>

        {/* Notes */}
        <section>
          <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wider">📝 Notas Clínicas</h3>
          <textarea 
            className="w-full h-24 p-3 border border-slate-200 dark:border-slate-700 rounded-[10px] text-sm focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 resize-none outline-none"
            placeholder="Añadir notas sobre esta pieza..."
            value={tooth.notes}
            onChange={(e) => onNotesChange(e.target.value)}
          />
        </section>

        {/* History */}
        <section>
          <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wider flex items-center gap-2">
            <Clock size={14} /> Historial
          </h3>
          <div className="space-y-3">
            {tooth.history.length > 0 ? (
              tooth.history.map((entry, idx) => (
                <div key={idx} className="flex gap-3 text-sm">
                  <span className="text-slate-500 dark:text-slate-400 shrink-0 font-medium">{entry.date}</span>
                  <span className="text-slate-700 dark:text-slate-300">{entry.description}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400 italic">No hay historial registrado.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
