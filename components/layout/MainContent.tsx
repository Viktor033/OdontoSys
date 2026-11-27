import React from "react";

export default function MainContent({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 p-6 relative transition-colors print:p-0 print:bg-white print:overflow-visible">
      <div className="max-w-7xl mx-auto h-full print:max-w-none print:h-auto">
        {children}
      </div>
    </main>
  );
}
