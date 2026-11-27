"use client";

import React from "react";
import { ToothState, SurfaceKey, SurfaceStatus, GlobalToothStatus } from "./types";

export interface PatientRecord {
  id: number;
  name: string;
  dni: string;
  age?: number;
  gender?: string;
  email?: string;
  insurance?: string;
  affiliateNumber?: string;
  phone?: string;
  allergies?: string;
  status?: "activo" | "tratamiento" | "inactivo";
  lastVisit?: string;
  nextAppt?: string;
  odontogramPreset?: {
    toothId: number;
    globalStatus?: GlobalToothStatus;
    surfaces?: Partial<Record<SurfaceKey, SurfaceStatus>>;
    notes?: string;
  }[];
  clinicalHistory: {
    date: string;
    tooth?: string;
    type?: string;
    procedure: string;
    professional: string;
    notes: string;
  }[];
}

export const MOCK_PATIENTS_DATA: PatientRecord[] = [
  {
    id: 1,
    name: "María González",
    dni: "28.456.123",
    age: 38,
    gender: "Femenino",
    email: "maria.gonzalez@email.com",
    insurance: "OSDE 310",
    affiliateNumber: "61-28456123-01",
    phone: "11 5432-8910",
    allergies: "Penicilina, Látex",
    status: "activo",
    lastVisit: "15 May 2026",
    nextAppt: "28 May 2026 - 15:30 hs",
    odontogramPreset: [
      { toothId: 16, surfaces: { occlusal: "filled", mesial: "filled" }, notes: "Resina A2 fotocurable" },
      { toothId: 14, surfaces: { occlusal: "caries" }, notes: "Caries incipiente a restaurar" },
      { toothId: 36, globalStatus: "endodontics", surfaces: { occlusal: "filled" }, notes: "Endodoncia obturada" },
      { toothId: 28, globalStatus: "absent", notes: "Exodoncia previa" },
    ],
    clinicalHistory: [
      { date: "15/05/2026", tooth: "16", type: "Procedimiento", procedure: "Obturación compuesta (Oclusal-Mesial)", professional: "Dr. Ricardo Pérez", notes: "Resina A2 fotocurable con aislamiento absoluto. Oclusión controlada." },
      { date: "02/05/2026", tooth: "General", type: "Prevención", procedure: "Limpieza ultrasónica y profilaxis", professional: "Dra. Lucía Méndez", notes: "Tartrectomía completa ambos maxilares + topicación con flúor. Se detecta caries en 14." },
      { date: "18/03/2026", tooth: "36", type: "Endodoncia", procedure: "Endodoncia multirradicular completa", professional: "Dr. Ricardo Pérez", notes: "Instrumentación rotatoria y obturación con gutapercha. Radiografía periapical de control." },
      { date: "10/11/2025", tooth: "28", type: "Cirugía", procedure: "Extracción simple tercer molar", professional: "Dr. Martín Gómez", notes: "Exodoncia sin complicaciones, sutura simple y analgesia." },
    ],
  },
  {
    id: 2,
    name: "Carlos Ruiz",
    dni: "32.871.904",
    age: 42,
    gender: "Masculino",
    email: "carlos.ruiz@email.com",
    insurance: "Swiss Medical",
    affiliateNumber: "800-328719-00",
    phone: "11 6123-4509",
    allergies: "Sin alergias declaradas",
    status: "tratamiento",
    lastVisit: "12 May 2026",
    nextAppt: "02 Jun 2026 - 11:00 hs",
    odontogramPreset: [
      { toothId: 46, globalStatus: "implant", notes: "Implante Titanio 4.0x10mm" },
      { toothId: 11, globalStatus: "crown", notes: "Corona de Zirconio" },
      { toothId: 26, surfaces: { distal: "caries" }, notes: "Caries distal" },
    ],
    clinicalHistory: [
      { date: "12/05/2026", tooth: "46", type: "Cirugía", procedure: "Colocación de Implante de Titanio", professional: "Dr. Martín Gómez", notes: "Implante 4.0x10mm torque 35Ncm. Cicatrización favorable." },
      { date: "20/03/2026", tooth: "11", type: "Prótesis", procedure: "Corona definitiva de Zirconio", professional: "Dra. Lucía Méndez", notes: "Cementado definitivo con ionómero resinoso." },
      { date: "05/02/2026", tooth: "General", type: "Diagnóstico", procedure: "Consulta inicial y radiografía panorámica", professional: "Dr. Ricardo Pérez", notes: "Relevamiento odontológico integral y plan de rehabilitación." },
    ],
  },
  {
    id: 3,
    name: "Ana Silva",
    dni: "41.203.876",
    age: 26,
    gender: "Femenino",
    email: "ana.silva@email.com",
    insurance: "Galeno Oro",
    affiliateNumber: "4509128-2",
    phone: "11 4981-2231",
    allergies: "Látex",
    status: "activo",
    lastVisit: "10 May 2026",
    nextAppt: "15 Ago 2026 - 17:00 hs",
    odontogramPreset: [
      { toothId: 24, surfaces: { occlusal: "sealant" }, notes: "Sellante preventivo" },
      { toothId: 25, surfaces: { occlusal: "sealant" }, notes: "Sellante preventivo" },
      { toothId: 12, surfaces: { vestibular: "cleaning" }, notes: "Profilaxis" },
    ],
    clinicalHistory: [
      { date: "10/05/2026", tooth: "24, 25", type: "Prevención", procedure: "Sellante de fosas y fisuras", professional: "Dra. Lucía Méndez", notes: "Control preventivo y sellado oclusal en premolares superiores." },
      { date: "14/02/2026", tooth: "General", type: "Estética", procedure: "Limpieza y blanqueamiento ambulatorio", professional: "Dra. Lucía Méndez", notes: "Entrega de férulas termoformadas y jeringas de peróxido al 16%." },
    ],
  },
  {
    id: 4,
    name: "Jorge López",
    dni: "25.674.321",
    age: 51,
    gender: "Masculino",
    email: "jorge.lopez@email.com",
    insurance: "Medifé Plata",
    affiliateNumber: "9920145-01",
    phone: "11 3341-7865",
    allergies: "AINEs (Ibuprofeno)",
    status: "tratamiento",
    lastVisit: "08 May 2026",
    nextAppt: "25 May 2026 - 10:00 hs",
    odontogramPreset: [
      { toothId: 14, surfaces: { occlusal: "fracture", vestibular: "filled" }, notes: "Fractura reconstruida" },
      { toothId: 47, globalStatus: "extraction", notes: "Extracción programada" },
      { toothId: 38, globalStatus: "absent" },
    ],
    clinicalHistory: [
      { date: "08/05/2026", tooth: "14", type: "Procedimiento", procedure: "Reconstrucción por fractura coronaria", professional: "Dr. Ricardo Pérez", notes: "Perno de fibra de vidrio + reconstrucción de muñón con composite." },
      { date: "22/01/2026", tooth: "47", type: "Diagnóstico", procedure: "Extracción indicada por caries penetrante", professional: "Dr. Martín Gómez", notes: "Se indica antibioterapia previa (Amoxicilina 500mg c/8hs)." },
    ],
  },
  {
    id: 5,
    name: "Laura Torres",
    dni: "38.901.245",
    age: 31,
    gender: "Femenino",
    email: "laura.torres@email.com",
    insurance: "Particular",
    affiliateNumber: "—",
    phone: "11 5890-1122",
    allergies: "Ninguna",
    status: "activo",
    lastVisit: "14 May 2026",
    nextAppt: "14 Nov 2026 - 16:00 hs",
    odontogramPreset: [
      { toothId: 37, surfaces: { distal: "filled", occlusal: "filled" }, notes: "Composite A3" },
      { toothId: 31, surfaces: { lingual: "cleaning" }, notes: "Tartrectomía" },
      { toothId: 41, surfaces: { lingual: "cleaning" }, notes: "Tartrectomía" },
    ],
    clinicalHistory: [
      { date: "14/05/2026", tooth: "37", type: "Procedimiento", procedure: "Obturación por caries distal", professional: "Dra. Lucía Méndez", notes: "Anestesia infiltrativa, restauración con composite A3." },
      { date: "01/03/2026", tooth: "General", type: "Prevención", procedure: "Limpieza periodontal ultrasónica", professional: "Dra. Lucía Méndez", notes: "Control de placa bacteriana e instrucción de higiene interdental." },
    ],
  },
  {
    id: 6,
    name: "Pedro Martínez",
    dni: "29.345.678",
    age: 45,
    gender: "Masculino",
    email: "pedro.martinez@email.com",
    insurance: "OSDE 210",
    affiliateNumber: "61-29345678-03",
    phone: "11 6778-9012",
    allergies: "Ninguna",
    status: "inactivo",
    lastVisit: "11 May 2026",
    nextAppt: "Sin turno asignado",
    odontogramPreset: [
      { toothId: 21, globalStatus: "endodontics", notes: "Necrosis pulpar tratada" },
      { toothId: 18, globalStatus: "absent" },
      { toothId: 28, globalStatus: "absent" },
    ],
    clinicalHistory: [
      { date: "11/05/2026", tooth: "21", type: "Endodoncia", procedure: "Endodoncia unirradicular y provisorio", professional: "Dr. Martín Gómez", notes: "Necrosis pulpar post-traumatismo. Conductometría y obturación." },
      { date: "19/12/2025", tooth: "18, 28", type: "Cirugía", procedure: "Extracción terceros molares superiores", professional: "Dr. Martín Gómez", notes: "Postoperatorio favorable, retiro de puntos a los 7 días." },
    ],
  },
];

export const INITIAL_PRINT_SURFACES: Record<SurfaceKey, SurfaceStatus> = {
  occlusal: "healthy",
  mesial: "healthy",
  distal: "healthy",
  vestibular: "healthy",
  lingual: "healthy",
};

export function buildTeethForPatient(patient: PatientRecord | null): Record<number, ToothState> {
  const ids = [
    18,17,16,15,14,13,12,11, 21,22,23,24,25,26,27,28,
    48,47,46,45,44,43,42,41, 31,32,33,34,35,36,37,38,
    55,54,53,52,51, 61,62,63,64,65,
    85,84,83,82,81, 71,72,73,74,75
  ];
  const state: Record<number, ToothState> = {};
  ids.forEach(id => {
    state[id] = {
      id,
      surfaces: { ...INITIAL_PRINT_SURFACES },
      globalStatus: "present",
      notes: "",
      history: []
    };
  });

  if (patient?.odontogramPreset) {
    patient.odontogramPreset.forEach(preset => {
      if (state[preset.toothId]) {
        state[preset.toothId] = {
          ...state[preset.toothId],
          globalStatus: preset.globalStatus || "present",
          surfaces: {
            ...state[preset.toothId].surfaces,
            ...(preset.surfaces || {}),
          },
          notes: preset.notes || "",
        };
      }
    });
  }

  return state;
}

// B&W representation for surfaces when printing
const BW_SURFACE_FILLS: Record<SurfaceStatus, string> = {
  healthy: "#FFFFFF",
  caries: "#111111",      // Solid black
  filled: "#777777",      // Medium gray
  cleaning: "#D4D4D4",    // Light gray
  fracture: "url(#bw-hatch)", // Diagonal lines pattern
  sealant: "url(#bw-dots)",   // Dotted pattern
};

const SURFACE_LABELS: Record<SurfaceStatus, string> = {
  healthy: "Sana",
  caries: "Caries",
  filled: "Obturación",
  cleaning: "Limpieza",
  fracture: "Fractura",
  sealant: "Sellante",
};

const GLOBAL_LABELS: Record<GlobalToothStatus, string> = {
  present: "Presente",
  absent: "Falta / Ausente",
  extraction: "Extracción",
  implant: "Implante",
  cleaning: "Limpieza",
  crown: "Corona",
  endodontics: "Endodoncia",
  erupting: "En Erupción",
  mobility1: "Movilidad I",
  mobility2: "Movilidad II",
  mobility3: "Movilidad III",
};

const SURFACE_NAMES: Record<SurfaceKey, string> = {
  occlusal: "Oclusal",
  vestibular: "Vestibular",
  lingual: "Lingual/Palatino",
  mesial: "Mesial",
  distal: "Distal",
};

interface OdontogramPrintSheetProps {
  teeth: Record<number, ToothState>;
  isPediatric: boolean;
  patient: PatientRecord | null;
}

function PrintToothSVG({ tooth }: { tooth: ToothState }) {
  const { id, surfaces, globalStatus } = tooth;
  const isRightQuadrant = (id >= 11 && id <= 18) || (id >= 41 && id <= 48) || (id >= 51 && id <= 55) || (id >= 81 && id <= 85);
  const isUpperQuadrant = (id >= 11 && id <= 28) || (id >= 51 && id <= 65);

  const leftSurfaceKey: SurfaceKey = isRightQuadrant ? "distal" : "mesial";
  const rightSurfaceKey: SurfaceKey = isRightQuadrant ? "mesial" : "distal";

  const getFill = (surface: SurfaceKey) => BW_SURFACE_FILLS[surfaces[surface]];

  return (
    <div className="flex flex-col items-center w-9">
      <span className={`text-[9px] font-bold text-black leading-none ${isUpperQuadrant ? "mb-0.5 order-first" : "mt-0.5 order-last"}`}>
        {id}
      </span>
      <div className="relative w-7 h-7">
        <svg viewBox="0 0 48 48" className="w-full h-full">
          <polygon points="0,0 48,0 36,12 12,12" fill={getFill("vestibular")} stroke="#000000" strokeWidth="1.5" />
          <polygon points="0,48 48,48 36,36 12,36" fill={getFill("lingual")} stroke="#000000" strokeWidth="1.5" />
          <polygon points="0,0 12,12 12,36 0,48" fill={getFill(leftSurfaceKey)} stroke="#000000" strokeWidth="1.5" />
          <polygon points="48,0 36,12 36,36 48,48" fill={getFill(rightSurfaceKey)} stroke="#000000" strokeWidth="1.5" />
          <rect x="12" y="12" width="24" height="24" fill={getFill("occlusal")} stroke="#000000" strokeWidth="1.5" />

          {/* Global Markers in strict B&W */}
          {globalStatus === "absent" && (
            <g stroke="#000000" strokeWidth="4">
              <line x1="24" y1="4" x2="24" y2="44" />
              <line x1="4" y1="24" x2="44" y2="24" />
            </g>
          )}
          {globalStatus === "extraction" && (
            <g stroke="#000000" strokeWidth="4">
              <line x1="6" y1="6" x2="42" y2="42" />
              <line x1="42" y1="6" x2="6" y2="42" />
            </g>
          )}
          {globalStatus === "endodontics" && (
            <circle cx="24" cy="24" r="7" fill="#000000" stroke="#FFFFFF" strokeWidth="1.5" />
          )}
          {globalStatus === "crown" && (
            <circle cx="24" cy="24" r="19" fill="none" stroke="#000000" strokeWidth="3.5" />
          )}
          {globalStatus === "implant" && (
            <text x="24" y="32" textAnchor="middle" fill="#000000" fontSize="24" fontWeight="bold" stroke="#FFFFFF" strokeWidth="0.8">I</text>
          )}
          {globalStatus === "cleaning" && (
            <text x="24" y="32" textAnchor="middle" fill="#000000" fontSize="24" fontWeight="bold" stroke="#FFFFFF" strokeWidth="0.8">L</text>
          )}
          {globalStatus === "erupting" && (
            <text x="24" y="32" textAnchor="middle" fill="#000000" fontSize="22" fontWeight="bold">↑</text>
          )}
          {globalStatus.startsWith("mobility") && (
            <text x="38" y="12" textAnchor="middle" fill="#000000" fontSize="11" fontWeight="bold">
              M{globalStatus.replace("mobility", "")}
            </text>
          )}
        </svg>
      </div>
    </div>
  );
}

export default function OdontogramPrintSheet({ teeth, isPediatric, patient }: OdontogramPrintSheetProps) {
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

  const activeIds = [...q1, ...q2, ...q4, ...q3];

  // Collect all modified teeth from current odontogram state
  const modifiedTeeth = activeIds
    .map(id => teeth[id])
    .filter(Boolean)
    .filter(t => {
      const hasSurfaceChange = (Object.keys(t.surfaces) as SurfaceKey[]).some(k => t.surfaces[k] !== "healthy");
      const hasGlobalChange = t.globalStatus !== "present";
      const hasNotes = t.notes.trim().length > 0;
      return hasSurfaceChange || hasGlobalChange || hasNotes;
    });

  const today = new Date().toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <div id="odontogram-print-sheet" className="hidden print:block bg-white text-black p-6 font-sans text-xs leading-snug">
      {/* Shared SVG Patterns for B&W fills */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <pattern id="bw-hatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#000000" strokeWidth="2.5" />
          </pattern>
          <pattern id="bw-dots" width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="2.5" cy="2.5" r="1.3" fill="#000000" />
          </pattern>
        </defs>
      </svg>

      {/* Header */}
      <div className="border-b-2 border-black pb-3 mb-4 flex justify-between items-start">
        <div>
          <h1 className="text-lg font-bold uppercase tracking-wide text-black">
            Historia Clínica Odontológica y Odontograma
          </h1>
          <p className="text-[11px] text-black mt-0.5">
            Consultorio Odontológico — Registro Clínico Oficial
          </p>
        </div>
        <div className="text-right text-[11px]">
          <p><strong>Fecha de emisión:</strong> {today}</p>
          <p><strong>Dentición:</strong> {isPediatric ? "Pediátrica (Temporal)" : "Adulto (Permanente)"}</p>
        </div>
      </div>

      {/* Patient Information Box */}
      <div className="border border-black p-3 mb-4 grid grid-cols-3 gap-y-1.5 gap-x-4 text-[11px]">
        <div><strong>Paciente:</strong> {patient ? patient.name : "___________________________"}</div>
        <div><strong>DNI:</strong> {patient ? patient.dni : "_________________"}</div>
        <div><strong>Edad:</strong> {patient?.age ? `${patient.age} años` : "______"}</div>
        <div><strong>Obra Social / Prepaga:</strong> {patient?.insurance || "Particular"}</div>
        <div><strong>N° Afiliado:</strong> {patient?.affiliateNumber || "—"}</div>
        <div><strong>Teléfono:</strong> {patient?.phone || "—"}</div>
        <div className="col-span-3 border-t border-black/30 pt-1 mt-0.5">
          <strong>Alerta Médica / Alergias:</strong> {patient?.allergies || "Sin antecedentes registrados"}
        </div>
      </div>

      {/* Last Odontogram Section */}
      <div className="border border-black p-3 mb-4">
        <div className="flex justify-between items-center border-b border-black pb-1.5 mb-3">
          <h2 className="text-xs font-bold uppercase tracking-wider">
            Último Odontograma Actualizado
          </h2>
          <span className="text-[10px]">Nomenclatura FDI</span>
        </div>

        {/* Arch Diagram */}
        <div className="flex flex-col items-center py-2">
          {/* Upper Arch */}
          <div className="flex items-center border-b border-black pb-3">
            <div className="flex flex-col items-end border-r border-black pr-3">
              <span className="text-[9px] font-bold mb-1 uppercase">Superior Derecho (C1)</span>
              <div className="flex gap-1">
                {q1.map(id => <PrintToothSVG key={id} tooth={teeth[id]} />)}
              </div>
            </div>
            <div className="flex flex-col items-start pl-3">
              <span className="text-[9px] font-bold mb-1 uppercase self-end">Superior Izquierdo (C2)</span>
              <div className="flex gap-1">
                {q2.map(id => <PrintToothSVG key={id} tooth={teeth[id]} />)}
              </div>
            </div>
          </div>

          {/* Lower Arch */}
          <div className="flex items-center pt-3">
            <div className="flex flex-col items-end border-r border-black pr-3">
              <div className="flex gap-1">
                {q4.map(id => <PrintToothSVG key={id} tooth={teeth[id]} />)}
              </div>
              <span className="text-[9px] font-bold mt-1 uppercase">Inferior Derecho (C4)</span>
            </div>
            <div className="flex flex-col items-start pl-3">
              <div className="flex gap-1">
                {q3.map(id => <PrintToothSVG key={id} tooth={teeth[id]} />)}
              </div>
              <span className="text-[9px] font-bold mt-1 uppercase self-end">Inferior Izquierdo (C3)</span>
            </div>
          </div>
        </div>

        {/* B&W Legend */}
        <div className="border-t border-black mt-3 pt-2 flex flex-wrap justify-between gap-2 text-[10px]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-bold uppercase">Caras:</span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 border border-black inline-block bg-white"></span> Sana
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 border border-black inline-block bg-black"></span> Caries
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 border border-black inline-block bg-[#777777]"></span> Obturación
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 border border-black inline-block bg-[#D4D4D4]"></span> Limpieza
            </span>
            <span className="inline-flex items-center gap-1">
              <svg width="12" height="12" className="border border-black"><rect width="12" height="12" fill="url(#bw-hatch)" /></svg> Fractura
            </span>
            <span className="inline-flex items-center gap-1">
              <svg width="12" height="12" className="border border-black"><rect width="12" height="12" fill="url(#bw-dots)" /></svg> Sellante
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-bold uppercase">Pieza:</span>
            <span><strong>X</strong> Extracción</span>
            <span><strong>+</strong> Falta/Ausente</span>
            <span><strong>I</strong> Implante</span>
            <span><strong>L</strong> Limpieza</span>
            <span><strong>◯</strong> Corona</span>
            <span><strong>●</strong> Endodoncia</span>
          </div>
        </div>
      </div>

      {/* Findings Table from Current Odontogram */}
      <div className="border border-black p-3 mb-4">
        <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
          Detalle de Hallazgos y Prestaciones en Odontograma Actual
        </h2>
        {modifiedTeeth.length > 0 ? (
          <table className="w-full border-collapse text-[11px]">
            <thead>
              <tr className="border-b border-black text-left">
                <th className="py-1 pr-2 w-16">Pieza</th>
                <th className="py-1 px-2 w-36">Estado General</th>
                <th className="py-1 px-2">Caras Afectadas / Tratadas</th>
                <th className="py-1 pl-2">Observaciones de Pieza</th>
              </tr>
            </thead>
            <tbody>
              {modifiedTeeth.map(t => {
                const surfaceDetails = (Object.keys(t.surfaces) as SurfaceKey[])
                  .filter(k => t.surfaces[k] !== "healthy")
                  .map(k => `${SURFACE_NAMES[k]}: ${SURFACE_LABELS[t.surfaces[k]]}`)
                  .join(" | ");

                return (
                  <tr key={t.id} className="border-b border-black/30">
                    <td className="py-1 pr-2 font-bold">#{t.id}</td>
                    <td className="py-1 px-2">{GLOBAL_LABELS[t.globalStatus]}</td>
                    <td className="py-1 px-2">{surfaceDetails || "—"}</td>
                    <td className="py-1 pl-2">{t.notes || "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <p className="text-[11px] italic">
            Sin hallazgos patológicos ni marcas registradas en el odontograma actual (todas las piezas presentes y sanas).
          </p>
        )}
      </div>

      {/* Clinical History Table */}
      <div className="border border-black p-3 mb-6">
        <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
          Historial Clínico y Evolución del Paciente
        </h2>
        <table className="w-full border-collapse text-[11px]">
          <thead>
            <tr className="border-b border-black text-left">
              <th className="py-1 pr-2 w-24">Fecha</th>
              <th className="py-1 px-2 w-16">Pieza</th>
              <th className="py-1 px-2 w-56">Prestación / Tratamiento</th>
              <th className="py-1 px-2 w-36">Profesional</th>
              <th className="py-1 pl-2">Evolución / Notas Clínicas</th>
            </tr>
          </thead>
          <tbody>
            {patient && patient.clinicalHistory.length > 0 ? (
              patient.clinicalHistory.map((item, idx) => (
                <tr key={idx} className="border-b border-black/30">
                  <td className="py-1.5 pr-2">{item.date}</td>
                  <td className="py-1.5 px-2 font-semibold">{item.tooth || "—"}</td>
                  <td className="py-1.5 px-2 font-medium">{item.procedure}</td>
                  <td className="py-1.5 px-2">{item.professional}</td>
                  <td className="py-1.5 pl-2">{item.notes}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-2 italic">
                  No se seleccionó un paciente o no registra prestaciones previas en la historia clínica.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Signatures Footer */}
      <div className="grid grid-cols-2 gap-12 pt-8 mt-6 text-center text-[11px]">
        <div className="border-t border-black pt-1.5 mx-8">
          Firma y Sello del Profesional Odontólogo
        </div>
        <div className="border-t border-black pt-1.5 mx-8">
          Conformidad del Paciente / Aclaración y DNI
        </div>
      </div>
    </div>
  );
}
