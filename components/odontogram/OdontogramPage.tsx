"use client";

import React, { useState, useCallback, useReducer } from "react";
import { CheckCircle2, X } from "lucide-react";
import OdontogramGrid from "./OdontogramGrid";
import OdontogramToolbar from "./OdontogramToolbar";
import OdontogramLegend from "./OdontogramLegend";
import ToothPanel from "./ToothPanel";
import OdontogramPrintSheet, { MOCK_PATIENTS_DATA, buildTeethForPatient } from "./OdontogramPrintSheet";
import { ToothState, SurfaceKey, PaintModeStatus, GlobalToothStatus, INITIAL_SURFACES } from "./types";
import { Clock, Printer } from "lucide-react";

// Setup initial state
const generateInitialTeeth = (): Record<number, ToothState> => buildTeethForPatient(null);

type Action = 
  | { type: "SET_SURFACE"; toothId: number; surface: SurfaceKey; status: any }
  | { type: "SET_GLOBAL"; toothId: number; status: GlobalToothStatus }
  | { type: "SET_NOTES"; toothId: number; notes: string }
  | { type: "LOAD_PATIENT"; teeth: Record<number, ToothState> };

function odontogramReducer(state: Record<number, ToothState>, action: Action) {
  switch (action.type) {
    case "LOAD_PATIENT":
      return action.teeth;
    case "SET_SURFACE":
      return {
        ...state,
        [action.toothId]: {
          ...state[action.toothId],
          surfaces: {
            ...state[action.toothId].surfaces,
            [action.surface]: action.status
          }
        }
      };
    case "SET_GLOBAL":
      return {
        ...state,
        [action.toothId]: {
          ...state[action.toothId],
          globalStatus: action.status
        }
      };
    case "SET_NOTES":
      return {
        ...state,
        [action.toothId]: {
          ...state[action.toothId],
          notes: action.notes
        }
      };
    default:
      return state;
  }
}

export default function OdontogramPage({ initialPatientId = 1 }: { initialPatientId?: number | null }) {
  const [teeth, dispatch] = useReducer(
    odontogramReducer,
    initialPatientId,
    (id) => buildTeethForPatient(MOCK_PATIENTS_DATA.find(p => p.id === id) || null)
  );
  const [paintMode, setPaintMode] = useState<PaintModeStatus | "eraser" | "selection">("selection");
  const [isPediatric, setIsPediatric] = useState(false);
  const [selectedToothId, setSelectedToothId] = useState<number | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<number | null>(initialPatientId);
  const [saveModalOpen, setSaveModalOpen] = useState(false);

  const handleSelectPatient = useCallback((id: number | null) => {
    setSelectedPatient(id);
    const found = MOCK_PATIENTS_DATA.find(p => p.id === id) || null;
    dispatch({ type: "LOAD_PATIENT", teeth: buildTeethForPatient(found) });
  }, []);
  
  // Context menu state
  const [contextMenu, setContextMenu] = useState<{x: number, y: number, toothId: number} | null>(null);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleSave = useCallback(() => {
    setSaveModalOpen(true);
  }, []);

  const GLOBAL_MODES: GlobalToothStatus[] = [
    "absent", "extraction", "implant", "crown", "endodontics",
    "erupting", "mobility1", "mobility2", "mobility3"
  ];
  const SURFACE_MODES = ["caries", "filled", "fracture", "sealant", "cleaning"];

  const handleSurfaceClick = useCallback((toothId: number, surface: SurfaceKey) => {
    if (paintMode === "selection") {
      setSelectedToothId(toothId);
      return;
    }
    if (paintMode === "eraser") {
      dispatch({ type: "SET_SURFACE", toothId, surface, status: "healthy" });
      dispatch({ type: "SET_GLOBAL", toothId, status: "present" });
    } else if (paintMode && SURFACE_MODES.includes(paintMode)) {
      dispatch({ type: "SET_SURFACE", toothId, surface, status: paintMode });
    } else if (paintMode && GLOBAL_MODES.includes(paintMode as GlobalToothStatus)) {
      dispatch({ type: "SET_GLOBAL", toothId, status: paintMode as GlobalToothStatus });
    }
  }, [paintMode]);

  const handleToothClick = useCallback((toothId: number) => {
    if (paintMode === "selection") {
      setSelectedToothId(toothId);
    } else if (paintMode === "eraser") {
      dispatch({ type: "SET_GLOBAL", toothId, status: "present" });
    } else if (paintMode && GLOBAL_MODES.includes(paintMode as GlobalToothStatus)) {
      dispatch({ type: "SET_GLOBAL", toothId, status: paintMode as GlobalToothStatus });
    }
  }, [paintMode]);

  const handleContextMenu = useCallback((e: React.MouseEvent, toothId: number) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY, toothId });
  }, []);

  const closeContextMenu = () => setContextMenu(null);

  const setGlobalStatus = (status: GlobalToothStatus) => {
    if (contextMenu) {
      dispatch({ type: "SET_GLOBAL", toothId: contextMenu.toothId, status });
      closeContextMenu();
    }
  };

  const currentPatient = MOCK_PATIENTS_DATA.find(p => p.id === selectedPatient) || null;

  return (
    <>
      <div className="flex flex-col h-full max-w-[1400px] mx-auto relative print:hidden" onClick={closeContextMenu}>
        {/* Toolbar */}
        <div className="shrink-0">
          <OdontogramToolbar 
            paintMode={paintMode} 
            setPaintMode={setPaintMode} 
            isPediatric={isPediatric}
            setIsPediatric={setIsPediatric}
            onPrint={handlePrint}
            onSave={handleSave}
            selectedPatient={selectedPatient}
            onSelectPatient={handleSelectPatient}
          />
        </div>

        {/* Main Grid */}
        <div className="flex-1 min-h-0 overflow-y-auto pb-8">
          <OdontogramGrid 
            teeth={teeth}
            onSurfaceClick={handleSurfaceClick}
            onToothClick={handleToothClick}
            onContextMenu={handleContextMenu}
            isPediatric={isPediatric}
          />
          
          <OdontogramLegend />

          {/* Clinical History of Selected Patient */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-[12px] shadow-sm border border-slate-200 dark:border-slate-800 mt-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-[#1B4F8A] dark:text-blue-400" />
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider">
                    Historial Clínico {currentPatient ? `— ${currentPatient.name}` : ""}
                  </h3>
                  {currentPatient && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      DNI {currentPatient.dni} • {currentPatient.insurance} • Alergias: <strong className="text-red-500">{currentPatient.allergies}</strong>
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-3 py-1.5 rounded-[8px] text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer self-start sm:self-auto"
              >
                <Printer size={14} />
                Imprimir Historial y Odontograma (B/N)
              </button>
            </div>

            {currentPatient && currentPatient.clinicalHistory.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">
                      <th className="py-2 pr-4 w-28">Fecha</th>
                      <th className="py-2 px-3 w-20">Pieza</th>
                      <th className="py-2 px-3 w-64">Prestación / Tratamiento</th>
                      <th className="py-2 px-3 w-44">Profesional</th>
                      <th className="py-2 pl-3">Evolución / Notas</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                    {currentPatient.clinicalHistory.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 pr-4 font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">{item.date}</td>
                        <td className="py-2.5 px-3 font-bold text-[#1B4F8A] dark:text-blue-400">{item.tooth || "—"}</td>
                        <td className="py-2.5 px-3 font-medium text-slate-800 dark:text-slate-200">{item.procedure}</td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-400">{item.professional}</td>
                        <td className="py-2.5 pl-3 text-slate-600 dark:text-slate-400">{item.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-slate-400 dark:text-slate-500 italic py-3">
                Seleccioná un paciente en el buscador superior para ver e imprimir su historial clínico.
              </p>
            )}
          </div>
        </div>

        {/* Slide-in Panel */}
        <ToothPanel 
          tooth={selectedToothId ? teeth[selectedToothId] : null}
          onClose={() => setSelectedToothId(null)}
          onNotesChange={(notes) => dispatch({ type: "SET_NOTES", toothId: selectedToothId!, notes })}
        />

        {/* Context Menu */}
        {contextMenu && (
          <div 
            className="fixed bg-white dark:bg-slate-900 shadow-lg rounded-[8px] border border-slate-200 dark:border-slate-800 py-1 z-50 w-48 text-sm"
            style={{ top: contextMenu.y, left: contextMenu.x }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-3 py-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 mb-1">
              Pieza {contextMenu.toothId}
            </div>
            <button className="w-full text-left px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300" onClick={() => setGlobalStatus("present")}>Sano / Presente</button>
            <button className="w-full text-left px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300" onClick={() => setGlobalStatus("absent")}>Falta / Ausente</button>
            <button className="w-full text-left px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300" onClick={() => setGlobalStatus("cleaning")}>Limpieza</button>
            <button className="w-full text-left px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300" onClick={() => setGlobalStatus("endodontics")}>Endodoncia</button>
            <button className="w-full text-left px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300" onClick={() => setGlobalStatus("crown")}>Corona</button>
            <button className="w-full text-left px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300" onClick={() => setGlobalStatus("implant")}>Implante</button>
            <button className="w-full text-left px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300" onClick={() => setGlobalStatus("extraction")}>Extracción</button>
            <button className="w-full text-left px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300" onClick={() => setGlobalStatus("erupting")}>En Erupción</button>
            <div className="border-t border-slate-100 dark:border-slate-800 my-1"></div>
            <button className="w-full text-left px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300" onClick={() => setGlobalStatus("mobility1")}>Movilidad I</button>
            <button className="w-full text-left px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300" onClick={() => setGlobalStatus("mobility2")}>Movilidad II</button>
            <button className="w-full text-left px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300" onClick={() => setGlobalStatus("mobility3")}>Movilidad III</button>
          </div>
        )}
        
        {/* Overlay for panel */}
        {selectedToothId && (
          <div 
            className="fixed inset-0 bg-black/20 z-40 transition-opacity" 
            onClick={() => setSelectedToothId(null)} 
          />
        )}

        {/* Save Confirmation Modal */}
        {saveModalOpen && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs z-[300] flex items-center justify-center p-4"
            onClick={() => setSaveModalOpen(false)}
          >
            <div
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[16px] shadow-2xl max-w-sm w-full p-6 relative flex flex-col items-center text-center animate-in fade-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSaveModalOpen(false)}
                className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X size={18} />
              </button>

              <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/30 text-[#27AE60] flex items-center justify-center mb-4">
                <CheckCircle2 size={32} />
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">
                Datos actualizados correctamente
              </h3>

              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                {currentPatient
                  ? `El odontograma y las notas clínicas de ${currentPatient.name} se guardaron con éxito.`
                  : "Los cambios en el odontograma se han registrado exitosamente."}
              </p>

              <button
                onClick={() => setSaveModalOpen(false)}
                className="w-full py-2.5 px-4 rounded-[10px] bg-[#27AE60] hover:bg-green-600 text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer"
              >
                Aceptar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Black & White Print Sheet */}
      <OdontogramPrintSheet
        teeth={teeth}
        isPediatric={isPediatric}
        patient={currentPatient}
      />
    </>
  );
}
