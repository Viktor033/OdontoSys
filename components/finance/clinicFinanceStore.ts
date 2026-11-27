"use client";

export interface ClinicAppointment {
  id: number;
  dayIdx: number; // 0 = Lunes .. 4 = Viernes
  time: string;
  hour: number;
  duration: number;
  title: string;
  patientId: number;
  patient: string;
  type: "consulta" | "tratamiento" | "cirugia" | "control" | "prevencion";
  attendanceStatus: "PENDIENTE" | "CONFIRMADO" | "ASISTIO" | "CANCELADO";
  paymentMode: "SIN_COBRO" | "COMPLETO" | "CUOTAS";
  totalCost: number;
  amountPaid: number;
  installmentsCount: number;
  paymentMethod: string;
  paymentRef: string;
  notes?: string;
}

export interface MonthlyPaymentRecord {
  id: string;
  appointmentId?: number;
  date: string;
  patient: string;
  concept: string;
  amount: number;
  mode: "COMPLETO" | "CUOTAS";
  method: string;
  ref: string;
}

const STORAGE_APPOINTMENTS_KEY = "odontosys_appointments_v1";
const STORAGE_PAYMENTS_KEY = "odontosys_monthly_payments_v1";
const BASE_MONTHLY_REVENUE = 1015000; // Base acumulada previa del mes

export const DEFAULT_APPOINTMENTS: ClinicAppointment[] = [
  {
    id: 1,
    dayIdx: 0,
    time: "09:00",
    hour: 9,
    duration: 60,
    title: "Limpieza Ultrasónica",
    patientId: 1,
    patient: "María González",
    type: "prevencion",
    attendanceStatus: "ASISTIO",
    paymentMode: "COMPLETO",
    totalCost: 40000,
    amountPaid: 40000,
    installmentsCount: 1,
    paymentMethod: "Transferencia",
    paymentRef: "TR-90122",
    notes: "Profilaxis bimaxilar completada.",
  },
  {
    id: 2,
    dayIdx: 0,
    time: "11:00",
    hour: 11,
    duration: 90,
    title: "Implante Pza 46",
    patientId: 2,
    patient: "Carlos Ruiz",
    type: "cirugia",
    attendanceStatus: "ASISTIO",
    paymentMode: "CUOTAS",
    totalCost: 360000,
    amountPaid: 100000,
    installmentsCount: 3,
    paymentMethod: "Efectivo",
    paymentRef: "CAJA-0515",
    notes: "Abona Cuota 1/3 en el turno.",
  },
  {
    id: 3,
    dayIdx: 1,
    time: "10:00",
    hour: 10,
    duration: 60,
    title: "Control y Sellantes",
    patientId: 3,
    patient: "Ana Silva",
    type: "control",
    attendanceStatus: "CONFIRMADO",
    paymentMode: "SIN_COBRO",
    totalCost: 35000,
    amountPaid: 0,
    installmentsCount: 1,
    paymentMethod: "Transferencia",
    paymentRef: "",
    notes: "Confirmado por WhatsApp.",
  },
  {
    id: 4,
    dayIdx: 2,
    time: "14:00",
    hour: 14,
    duration: 120,
    title: "Reconstrucción Coronaria",
    patientId: 4,
    patient: "Jorge López",
    type: "tratamiento",
    attendanceStatus: "CANCELADO",
    paymentMode: "SIN_COBRO",
    totalCost: 95000,
    amountPaid: 0,
    installmentsCount: 2,
    paymentMethod: "Efectivo",
    paymentRef: "",
    notes: "Reprogramar para la próxima semana.",
  },
  {
    id: 5,
    dayIdx: 3,
    time: "15:00",
    hour: 15,
    duration: 60,
    title: "Obturación Resina Pza 37",
    patientId: 5,
    patient: "Laura Torres",
    type: "tratamiento",
    attendanceStatus: "ASISTIO",
    paymentMode: "COMPLETO",
    totalCost: 45000,
    amountPaid: 45000,
    installmentsCount: 1,
    paymentMethod: "Tarjeta Débito",
    paymentRef: "VISA-7741",
    notes: "Abonó el turno completo.",
  },
  {
    id: 6,
    dayIdx: 4,
    time: "16:00",
    hour: 16,
    duration: 90,
    title: "Endodoncia Pza 21",
    patientId: 6,
    patient: "Pedro Martínez",
    type: "tratamiento",
    attendanceStatus: "PENDIENTE",
    paymentMode: "CUOTAS",
    totalCost: 120000,
    amountPaid: 0,
    installmentsCount: 3,
    paymentMethod: "Transferencia",
    paymentRef: "",
    notes: "Planificado en 3 cuotas de $ 40.000.",
  },
];

export function loadClinicAppointments(): ClinicAppointment[] {
  if (typeof window === "undefined") return DEFAULT_APPOINTMENTS;
  try {
    const raw = localStorage.getItem(STORAGE_APPOINTMENTS_KEY);
    if (!raw) return DEFAULT_APPOINTMENTS;
    return JSON.parse(raw);
  } catch {
    return DEFAULT_APPOINTMENTS;
  }
}

export function saveClinicAppointments(list: ClinicAppointment[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_APPOINTMENTS_KEY, JSON.stringify(list));
  window.dispatchEvent(new Event("clinic-finance-updated"));
}

export function loadExtraPayments(): MonthlyPaymentRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_PAYMENTS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function getMonthlyFinancialSummary(appointments?: ClinicAppointment[]) {
  const list = appointments ?? loadClinicAppointments();

  // Suma de todo lo abonado efectivamente en los turnos (que no estén cancelados)
  const collectedFromAppointments = list
    .filter(a => a.attendanceStatus !== "CANCELADO" && a.amountPaid > 0)
    .reduce((sum, a) => sum + a.amountPaid, 0);

  // Saldo pendiente en cuotas de turnos activos
  const pendingInInstallments = list
    .filter(a => a.attendanceStatus !== "CANCELADO" && a.paymentMode === "CUOTAS")
    .reduce((sum, a) => sum + Math.max(0, a.totalCost - a.amountPaid), 0);

  const totalMonthlyRevenue = BASE_MONTHLY_REVENUE + collectedFromAppointments;

  const attendedCount = list.filter(a => a.attendanceStatus === "ASISTIO").length;
  const confirmedCount = list.filter(a => a.attendanceStatus === "CONFIRMADO").length;
  const cancelledCount = list.filter(a => a.attendanceStatus === "CANCELADO").length;
  const pendingCount = list.filter(a => a.attendanceStatus === "PENDIENTE").length;

  return {
    totalMonthlyRevenue,
    collectedFromAppointments,
    pendingInInstallments,
    attendedCount,
    confirmedCount,
    cancelledCount,
    pendingCount,
    totalAppointments: list.length,
  };
}
