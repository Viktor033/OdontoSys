import React from "react";
import { AlertTriangle, Clock, Activity, FileWarning, ArrowRight, FileText } from "lucide-react";

export default function AlertsPanel() {
  const alerts = [
    { id: 1, type: "urgent", icon: Activity, title: "Pacientes con dolor urgente", desc: "2 pacientes reportan dolor (score ≥7)", color: "text-[#E74C3C]", bg: "bg-red-50", hover: "hover:border-red-200" },
    { id: 2, type: "warning", icon: FileWarning, title: "Presupuestos sin respuesta", desc: "4 presupuestos > 48hs sin aprobar", color: "text-yellow-600", bg: "bg-yellow-50", hover: "hover:border-yellow-200" },
    { id: 3, type: "warning", icon: Clock, title: "Turnos sin confirmar mañana", desc: "3 turnos requieren contacto", color: "text-yellow-600", bg: "bg-yellow-50", hover: "hover:border-yellow-200" },
    { id: 4, type: "info", icon: AlertTriangle, title: "Pacientes inactivos", desc: "15 sin visita > 6 meses", color: "text-[#2E86C1]", bg: "bg-blue-50", hover: "hover:border-blue-200" },
    { id: 5, type: "success", icon: FileText, title: "Liquidaciones pendientes", desc: "OSDE listo para envío", color: "text-[#27AE60]", bg: "bg-green-50", hover: "hover:border-green-200" },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[12px] shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 shrink-0">
        <h2 className="font-semibold text-slate-800 dark:text-slate-100 text-base flex items-center gap-2">
          <AlertTriangle size={18} className="text-[#E74C3C]" />
          Alertas Activas
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        {alerts.map((alert) => (
          <div key={alert.id} className={`flex items-center gap-3 p-3 rounded-[10px] border border-slate-100 dark:border-slate-800 ${alert.hover} hover:shadow-sm transition-all group cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800`}>
            <div className={`p-2 rounded-[8px] ${alert.bg} dark:bg-slate-800 ${alert.color} shrink-0`}>
              <alert.icon size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{alert.title}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{alert.desc}</p>
            </div>
            <button className="text-slate-400 group-hover:text-[#1B4F8A] dark:group-hover:text-blue-400 transition-colors shrink-0">
              <ArrowRight size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
