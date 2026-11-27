import React from "react";
import { ToothState, SurfaceKey } from "./types";
import { ToothSVG } from "./ToothSVG";

interface OdontogramGridProps {
  teeth: Record<number, ToothState>;
  onSurfaceClick: (toothId: number, surface: SurfaceKey) => void;
  onToothClick: (toothId: number) => void;
  onContextMenu: (e: React.MouseEvent, toothId: number) => void;
  isPediatric: boolean;
}

export default function OdontogramGrid({
  teeth,
  onSurfaceClick,
  onToothClick,
  onContextMenu,
  isPediatric,
}: OdontogramGridProps) {
  // Define quadrant layouts
  const adultQ1 = [18, 17, 16, 15, 14, 13, 12, 11];
  const adultQ2 = [21, 22, 23, 24, 25, 26, 27, 28];
  const adultQ3 = [31, 32, 33, 34, 35, 36, 37, 38];
  const adultQ4 = [48, 47, 46, 45, 44, 43, 42, 41];

  const pedQ1 = [55, 54, 53, 52, 51];
  const pedQ2 = [61, 62, 63, 64, 65];
  const pedQ3 = [71, 72, 73, 74, 75];
  const pedQ4 = [85, 84, 83, 82, 81];

  const q1 = isPediatric ? pedQ1 : adultQ1;
  const q2 = isPediatric ? pedQ2 : adultQ2;
  const q3 = isPediatric ? pedQ3 : adultQ3;
  const q4 = isPediatric ? pedQ4 : adultQ4;

  const renderQuadrant = (ids: number[]) => (
    <div className="flex gap-1 sm:gap-2 justify-center">
      {ids.map((id) => (
        <ToothSVG
          key={id}
          tooth={teeth[id] || { id, surfaces: { occlusal: 'healthy', mesial: 'healthy', distal: 'healthy', vestibular: 'healthy', lingual: 'healthy' }, globalStatus: 'present', notes: '', history: [] }}
          onSurfaceClick={onSurfaceClick}
          onToothClick={onToothClick}
          onContextMenu={onContextMenu}
        />
      ))}
    </div>
  );

  return (
    <div className="flex flex-col items-center bg-white dark:bg-slate-900 p-4 sm:p-8 rounded-[12px] shadow-sm border border-slate-200 dark:border-slate-800 overflow-x-auto">
      {/* Upper Arch */}
      <div className="flex flex-col gap-6 w-max">
        <div className="flex items-center gap-4 sm:gap-8 border-b-2 border-slate-300 dark:border-slate-700 pb-6">
          <div className="flex flex-col items-end border-r-2 border-slate-300 dark:border-slate-700 pr-4 sm:pr-8 relative">
            <span className="absolute -top-6 left-0 text-xs text-slate-400 dark:text-slate-500 font-medium">SUPERIOR DERECHO</span>
            {renderQuadrant(q1)}
          </div>
          <div className="flex flex-col items-start pl-4 sm:pl-8 relative">
            <span className="absolute -top-6 right-0 text-xs text-slate-400 dark:text-slate-500 font-medium">SUPERIOR IZQUIERDO</span>
            {renderQuadrant(q2)}
          </div>
        </div>

        {/* Lower Arch */}
        <div className="flex items-center gap-4 sm:gap-8 pt-6">
          <div className="flex flex-col items-end border-r-2 border-slate-300 dark:border-slate-700 pr-4 sm:pr-8 relative">
            {renderQuadrant(q4)}
            <span className="absolute -bottom-6 left-0 text-xs text-slate-400 dark:text-slate-500 font-medium">INFERIOR DERECHO</span>
          </div>
          <div className="flex flex-col items-start pl-4 sm:pl-8 relative">
            {renderQuadrant(q3)}
            <span className="absolute -bottom-6 right-0 text-xs text-slate-400 dark:text-slate-500 font-medium">INFERIOR IZQUIERDO</span>
          </div>
        </div>
      </div>
    </div>
  );
}
