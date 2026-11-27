import React from "react";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  mainValue: string | number;
  subtext: string;
  progress?: number;
  icon: LucideIcon;
  borderColorClass?: string;
  iconColorClass?: string;
}

export default function KPICard({
  title,
  mainValue,
  subtext,
  progress,
  icon: Icon,
  borderColorClass = "border-slate-200",
  iconColorClass = "text-[#1B4F8A]",
}: KPICardProps) {
  return (
    <div className={`bg-white dark:bg-slate-900 rounded-[12px] p-5 border-l-4 shadow-sm flex flex-col justify-between transition-colors ${borderColorClass}`}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</h3>
        <div className={`p-2 bg-slate-50 dark:bg-slate-800 rounded-[8px] ${iconColorClass}`}>
          <Icon size={18} />
        </div>
      </div>
      <div>
        <div className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-1">{mainValue}</div>
        <p className="text-xs text-slate-500 dark:text-slate-400">{subtext}</p>
        {progress !== undefined && (
          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 mt-3">
            <div
              className="bg-[#27AE60] h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}
      </div>
    </div>
  );
}
