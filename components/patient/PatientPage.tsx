"use client";

import React from "react";
import PatientHeader from "./PatientHeader";
import PatientTabs from "./PatientTabs";
import OdontogramPrintSheet, { MOCK_PATIENTS_DATA, buildTeethForPatient } from "../odontogram/OdontogramPrintSheet";

export default function PatientPage({ patientId = 1 }: { patientId?: number }) {
  const [activeTab, setActiveTab] = React.useState("resumen");
  const patient = MOCK_PATIENTS_DATA.find(p => p.id === patientId) || MOCK_PATIENTS_DATA[0];
  const teeth = buildTeethForPatient(patient);

  return (
    <>
      <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 print:hidden">
        <PatientHeader
          patient={patient}
          onPrint={() => window.print()}
          onOpenTab={(tabId) => setActiveTab(tabId)}
        />
        <div className="flex-1 min-h-0">
          <PatientTabs
            patient={patient}
            onPrint={() => window.print()}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
      </div>

      {/* Black & White Clinical Print Sheet for this Patient */}
      <OdontogramPrintSheet
        teeth={teeth}
        isPediatric={false}
        patient={patient}
      />
    </>
  );
}
