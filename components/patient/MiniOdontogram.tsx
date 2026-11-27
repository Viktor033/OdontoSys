import React from "react";

export default function MiniOdontogram() {
  // Mock simplified visualization of 32 teeth
  const arch1 = Array.from({length: 16});
  const arch2 = Array.from({length: 16});

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[10px] p-4 flex flex-col items-center gap-2 shadow-sm cursor-pointer hover:border-[#2E86C1] transition-colors group">
      <div className="flex justify-between w-full mb-1">
        <span className="text-[10px] font-semibold text-slate-400">SUPERIOR</span>
      </div>
      <div className="flex gap-1">
        {arch1.map((_, i) => (
          <div key={`u-${i}`} className={`w-3 h-4 border border-slate-300 dark:border-slate-700 rounded-[2px] ${i === 4 ? 'bg-red-400 border-red-500' : i === 12 ? 'bg-blue-400 border-blue-500' : 'bg-white dark:bg-slate-800'}`}></div>
        ))}
      </div>
      
      <div className="w-full h-px bg-slate-100 dark:bg-slate-800 my-1"></div>
      
      <div className="flex gap-1">
        {arch2.map((_, i) => (
          <div key={`l-${i}`} className={`w-3 h-4 border border-slate-300 dark:border-slate-700 rounded-[2px] ${i === 8 ? 'bg-orange-400 border-orange-500' : 'bg-white dark:bg-slate-800'}`}></div>
        ))}
      </div>
      <div className="flex justify-between w-full mt-1">
        <span className="text-[10px] font-semibold text-slate-400">INFERIOR</span>
      </div>
      
      <div className="mt-3 text-xs text-[#2E86C1] dark:text-slate-300 font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
        Ver odontograma interactivo →
      </div>
    </div>
  );
}
