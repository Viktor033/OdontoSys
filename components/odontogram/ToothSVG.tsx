import React from "react";
import { ToothState, SurfaceKey, SURFACE_COLORS, SurfaceStatus } from "./types";

interface ToothSVGProps {
  tooth: ToothState;
  onSurfaceClick: (toothId: number, surface: SurfaceKey) => void;
  onToothClick: (toothId: number) => void;
  onContextMenu: (e: React.MouseEvent, toothId: number) => void;
}

const ToothSVGComponent: React.FC<ToothSVGProps> = ({ tooth, onSurfaceClick, onToothClick, onContextMenu }) => {
  const { id, surfaces, globalStatus } = tooth;

  // Determine which side is mesial/distal based on quadrant
  // Q1 (11-18) & Q4 (41-48): Left side of the screen is patient's Right. Midline is on the Right of these teeth.
  // So Mesial (towards midline) is Right polygon, Distal is Left polygon.
  // Q2 (21-28) & Q3 (31-38): Right side of the screen is patient's Left. Midline is on the Left of these teeth.
  // So Mesial is Left polygon, Distal is Right polygon.
  const isRightQuadrant = (id >= 11 && id <= 18) || (id >= 41 && id <= 48); // Patient's right (our left on screen)
  const isUpperQuadrant = (id >= 11 && id <= 28) || (id >= 51 && id <= 65);

  const leftSurfaceKey: SurfaceKey = isRightQuadrant ? "distal" : "mesial";
  const rightSurfaceKey: SurfaceKey = isRightQuadrant ? "mesial" : "distal";

  const getSurfaceColor = (surface: SurfaceKey) => {
    const status = surfaces[surface];
    if (status === "healthy") return "var(--color-slate-100)";
    return SURFACE_COLORS[status];
  };

  const handleSurfaceClick = (e: React.MouseEvent, surface: SurfaceKey) => {
    e.stopPropagation();
    onSurfaceClick(id, surface);
  };

  const handleToothClick = () => {
    onToothClick(id);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    onContextMenu(e, id);
  };

  return (
    <div 
      className="relative group cursor-pointer w-11 h-11 sm:w-12 sm:h-14 flex flex-col items-center select-none"
      onClick={handleToothClick}
      onContextMenu={handleContextMenu}
      title={`Pieza ${id}`}
    >
      {/* Tooth ID */}
      <span className={`text-[10px] sm:text-xs font-semibold mb-1 ${isUpperQuadrant ? "order-first" : "order-last mt-1"}`}>
        {id}
      </span>

      {/* SVG Shape */}
      <div className="relative w-8 h-8 sm:w-10 sm:h-10 hover:scale-105 transition-transform duration-150">
        <svg viewBox="0 0 48 48" className="w-full h-full drop-shadow-sm">
          {/* Top: Vestibular */}
          <polygon 
            points="0,0 48,0 36,12 12,12" 
            fill={getSurfaceColor("vestibular")} 
            stroke="#94a3b8" 
            strokeWidth="1.5"
            onClick={(e) => handleSurfaceClick(e, "vestibular")}
            className="hover:opacity-80 transition-opacity"
          />
          {/* Bottom: Lingual/Palatino */}
          <polygon 
            points="0,48 48,48 36,36 12,36" 
            fill={getSurfaceColor("lingual")} 
            stroke="#94a3b8" 
            strokeWidth="1.5"
            onClick={(e) => handleSurfaceClick(e, "lingual")}
            className="hover:opacity-80 transition-opacity"
          />
          {/* Left: Mesial/Distal */}
          <polygon 
            points="0,0 12,12 12,36 0,48" 
            fill={getSurfaceColor(leftSurfaceKey)} 
            stroke="#94a3b8" 
            strokeWidth="1.5"
            onClick={(e) => handleSurfaceClick(e, leftSurfaceKey)}
            className="hover:opacity-80 transition-opacity"
          />
          {/* Right: Mesial/Distal */}
          <polygon 
            points="48,0 36,12 36,36 48,48" 
            fill={getSurfaceColor(rightSurfaceKey)} 
            stroke="#94a3b8" 
            strokeWidth="1.5"
            onClick={(e) => handleSurfaceClick(e, rightSurfaceKey)}
            className="hover:opacity-80 transition-opacity"
          />
          {/* Center: Occlusal */}
          <rect 
            x="12" y="12" width="24" height="24" 
            fill={getSurfaceColor("occlusal")} 
            stroke="#94a3b8" 
            strokeWidth="1.5"
            onClick={(e) => handleSurfaceClick(e, "occlusal")}
            className="hover:opacity-80 transition-opacity"
          />
        </svg>

        {/* Global Overlays */}
        {globalStatus === "absent" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-red-500 font-bold text-3xl opacity-80 rotate-45">+</span>
          </div>
        )}
        {globalStatus === "extraction" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-red-500 font-bold text-3xl opacity-90">X</span>
          </div>
        )}
        {globalStatus === "endodontics" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-3 h-3 bg-black rounded-full shadow-sm"></div>
          </div>
        )}
        {globalStatus === "crown" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-blue-500 font-bold text-2xl drop-shadow-md">C</span>
          </div>
        )}
        {globalStatus === "implant" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-green-500 font-bold text-2xl drop-shadow-md">I</span>
          </div>
        )}
        {globalStatus === "cleaning" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-cyan-500 font-bold text-2xl drop-shadow-md">L</span>
          </div>
        )}
        {globalStatus === "erupting" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-blue-500 font-bold text-xl drop-shadow-md">↑</span>
          </div>
        )}
        {globalStatus.startsWith("mobility") && (
          <div className="absolute -top-3 -right-3 pointer-events-none">
            <span className="text-orange-500 font-bold text-xs bg-white dark:bg-slate-800 rounded shadow-sm px-1 border border-orange-200 dark:border-orange-800">
              M{globalStatus.replace("mobility", "")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export const ToothSVG = React.memo(ToothSVGComponent);
