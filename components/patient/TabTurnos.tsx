import React from "react";
import { Plus, MoreVertical, Filter } from "lucide-react";

export default function TabTurnos() {
  const turnos = [
    { date: "18 May 2026", time: "15:30", treatment: "Endodoncia - Sesión 2", duration: "60 min", status: "FUTURO" },
    { date: "02 May 2026", time: "10:00", treatment: "Limpieza + Evaluación", duration: "30 min", status: "REALIZADO" },
    { date: "15 Abr 2026", time: "16:45", treatment: "Endodoncia - Sesión 1", duration: "90 min", status: "REALIZADO" },
    { date: "10 Abr 2026", time: "09:00", treatment: "Consulta Inicial", duration: "15 min", status: "CANCELADO" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "FUTURO": return <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-blue-100 dark:bg-blue-900/30 text-[#2E86C1] dark:text-blue-400">FUTURO</span>;
      case "REALIZADO": return <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-green-100 dark:bg-green-900/30 text-[#27AE60] dark:text-green-400">REALIZADO</span>;
      case "CANCELADO": return <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400">CANCELADO</span>;
      default: return null;
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[12px] h-full flex flex-col">
      <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex gap-2">
          <button className="px-3 py-1.5 text-sm font-medium bg-[#1B4F8A] text-white rounded-[8px]">Todos</button>
          <button className="px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-[8px] transition-colors">Futuros</button>
          <button className="px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-[8px] transition-colors">Realizados</button>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#2E86C1] text-white rounded-[8px] text-sm font-medium hover:bg-blue-600 transition-colors shadow-sm">
          <Plus size={16} />
          Nuevo Turno
        </button>
      </div>

      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
              <th className="px-5 py-3 font-semibold border-b border-slate-200 dark:border-slate-800">Fecha y Hora</th>
              <th className="px-5 py-3 font-semibold border-b border-slate-200 dark:border-slate-800">Tratamiento</th>
              <th className="px-5 py-3 font-semibold border-b border-slate-200 dark:border-slate-800">Duración</th>
              <th className="px-5 py-3 font-semibold border-b border-slate-200 dark:border-slate-800">Estado</th>
              <th className="px-5 py-3 font-semibold border-b border-slate-200 dark:border-slate-800 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {turnos.map((turno, idx) => (
              <tr key={idx} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer group">
                <td className="px-5 py-4">
                  <div className="font-semibold text-slate-800 dark:text-slate-100">{turno.date}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">{turno.time}</div>
                </td>
                <td className="px-5 py-4 text-sm text-slate-700 dark:text-slate-300 font-medium">{turno.treatment}</td>
                <td className="px-5 py-4 text-sm text-slate-500 dark:text-slate-400">{turno.duration}</td>
                <td className="px-5 py-4">{getStatusBadge(turno.status)}</td>
                <td className="px-5 py-4 text-right">
                  <button className="p-1.5 text-slate-400 hover:text-[#1B4F8A] dark:hover:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-md transition-colors opacity-0 group-hover:opacity-100">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
