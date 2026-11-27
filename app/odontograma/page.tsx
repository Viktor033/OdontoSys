import OdontogramPage from "../../components/odontogram/OdontogramPage";

export default function Odontograma() {
  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors print:block print:h-auto print:border-none print:shadow-none print:overflow-visible">
      <div className="p-5 border-b border-slate-200 dark:border-slate-800 shrink-0 print:hidden">
        <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Módulo de Odontograma Interactivo</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Selecciona un paciente o utiliza el lienzo en blanco para pruebas.</p>
      </div>
      <div className="flex-1 overflow-y-auto p-4 print:p-0 print:overflow-visible">
        <OdontogramPage />
      </div>
    </div>
  );
}
