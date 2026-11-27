import React from "react";
import { SURFACE_COLORS } from "./types";

export default function OdontogramLegend() {
  const surfaceItems = [
    { label: "Sana", color: SURFACE_COLORS.healthy, border: "border border-slate-300" },
    { label: "Caries", color: SURFACE_COLORS.caries },
    { label: "Obturada", color: SURFACE_COLORS.filled },
    { label: "Limpieza", color: SURFACE_COLORS.cleaning },
    { label: "Fractura", color: SURFACE_COLORS.fracture },
    { label: "Sellante", color: SURFACE_COLORS.sealant },
  ];

  const globalItems = [
    { label: "Falta / Ausente", render: () => <span className="text-red-500 font-bold text-lg rotate-45 leading-none">+</span> },
    { label: "Extracción", render: () => <span className="text-red-500 font-bold leading-none">X</span> },
    { label: "Implante", render: () => <span className="text-green-500 font-bold leading-none">I</span> },
    { label: "Limpieza", render: () => <span className="text-cyan-500 font-bold leading-none">L</span> },
    { label: "Endodoncia", render: () => <div className="w-2.5 h-2.5 bg-black dark:bg-white rounded-full"></div> },
    { label: "Corona", render: () => <span className="text-blue-500 font-bold leading-none">C</span> },
    { label: "En Erupción", render: () => <span className="text-blue-500 font-bold leading-none">↑</span> },
    { label: "Movilidad", render: () => <span className="text-orange-500 font-bold text-[10px] bg-white border border-orange-200 px-0.5 rounded leading-none">M1</span> },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 p-4 rounded-[12px] shadow-sm border border-slate-200 dark:border-slate-800 mt-6 flex flex-col md:flex-row gap-6 md:gap-12 justify-center">
      <div>
        <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wider">Estados por Cara</h4>
        <div className="flex flex-wrap gap-4">
          {surfaceItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <div 
                className={`w-4 h-4 rounded-sm ${item.border ? 'border border-slate-300 dark:border-slate-600' : ''}`}
                style={{ backgroundColor: item.color === '#FFFFFF' ? 'var(--color-slate-100)' : item.color }}
              ></div>
              <span className="text-sm text-slate-700 dark:text-slate-300">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full md:w-px h-px md:h-auto bg-slate-200 dark:bg-slate-700"></div>

      <div>
        <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wider">Estados Globales</h4>
        <div className="flex flex-wrap gap-4">
          {globalItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <div className="w-5 h-5 flex items-center justify-center bg-slate-50 dark:bg-slate-800 rounded border border-slate-100 dark:border-slate-700">
                {item.render()}
              </div>
              <span className="text-sm text-slate-700 dark:text-slate-300">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
