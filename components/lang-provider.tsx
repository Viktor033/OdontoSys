"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "es" | "en" | "pt";

// ─── Translation Dictionary ───────────────────────────────────────────────────
export const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  es: {
    // Nav
    "nav.dashboard":    "Dashboard",
    "nav.patients":     "Pacientes",
    "nav.agenda":       "Agenda",
    "nav.odontogram":   "Odontograma",
    "nav.history":      "Historiales",
    "nav.metrics":      "Métricas",
    "nav.admin":        "Administración",
    "nav.config":       "Configuración",
    // Topbar
    "topbar.search":    "Buscar pacientes, turnos...",
    "topbar.system":    "Sistema",
    // Dashboard
    "dash.title":       "Dashboard",
    "dash.today":       "Agenda de Hoy",
    "dash.alerts":      "Alertas Activas",
    "dash.newPatient":  "Nuevo Paciente",
    "dash.newAppt":     "Nuevo Turno",
    "dash.odontogram":  "Abrir Odontograma",
    "dash.history":     "Generar Historial",
    "dash.budget":      "Nuevo Presupuesto",
    "dash.weekAppts":   "Turnos esta semana",
    "dash.treatments":  "Distribución de tratamientos",
    "dash.revenue":     "Facturación (6 meses)",
    // Common
    "btn.save":         "Guardar",
    "btn.cancel":       "Cancelar",
    "btn.print":        "Imprimir",
    "btn.close":        "Cerrar",
    "btn.add":          "Agregar",
    // Odontogram
    "odonto.patient":   "Paciente",
    "odonto.select":    "Seleccionar paciente...",
    "odonto.select_lbl":"Selección",
    "odonto.caries":    "Caries",
    "odonto.filling":   "Obturación",
    "odonto.eraser":    "Borrador",
    "odonto.adult":     "Adulto",
    "odonto.pediatric": "Pediátrico",
    "odonto.ai":        "IA",
    // Patients
    "pat.title":        "Pacientes",
    "pat.search":       "Buscar por nombre o DNI...",
    "pat.new":          "Nuevo Paciente",
    // Agenda
    "agenda.title":     "Agenda Semanal",
    "agenda.newAppt":   "Nuevo Turno",
    "agenda.prev":      "Anterior",
    "agenda.next":      "Siguiente",
  },
  en: {
    "nav.dashboard":    "Dashboard",
    "nav.patients":     "Patients",
    "nav.agenda":       "Schedule",
    "nav.odontogram":   "Odontogram",
    "nav.history":      "Records",
    "nav.metrics":      "Metrics",
    "nav.admin":        "Administration",
    "nav.config":       "Settings",
    "topbar.search":    "Search patients, appointments...",
    "topbar.system":    "System",
    "dash.title":       "Dashboard",
    "dash.today":       "Today's Schedule",
    "dash.alerts":      "Active Alerts",
    "dash.newPatient":  "New Patient",
    "dash.newAppt":     "New Appointment",
    "dash.odontogram":  "Open Odontogram",
    "dash.history":     "Generate Record",
    "dash.budget":      "New Quote",
    "dash.weekAppts":   "Appointments this week",
    "dash.treatments":  "Treatment distribution",
    "dash.revenue":     "Revenue (6 months)",
    "btn.save":         "Save",
    "btn.cancel":       "Cancel",
    "btn.print":        "Print",
    "btn.close":        "Close",
    "btn.add":          "Add",
    "odonto.patient":   "Patient",
    "odonto.select":    "Select patient...",
    "odonto.select_lbl":"Selection",
    "odonto.caries":    "Caries",
    "odonto.filling":   "Filling",
    "odonto.eraser":    "Eraser",
    "odonto.adult":     "Adult",
    "odonto.pediatric": "Pediatric",
    "odonto.ai":        "AI",
    "pat.title":        "Patients",
    "pat.search":       "Search by name or ID...",
    "pat.new":          "New Patient",
    "agenda.title":     "Weekly Schedule",
    "agenda.newAppt":   "New Appointment",
    "agenda.prev":      "Previous",
    "agenda.next":      "Next",
  },
  pt: {
    "nav.dashboard":    "Painel",
    "nav.patients":     "Pacientes",
    "nav.agenda":       "Agenda",
    "nav.odontogram":   "Odontograma",
    "nav.history":      "Históricos",
    "nav.metrics":      "Métricas",
    "nav.admin":        "Administração",
    "nav.config":       "Configurações",
    "topbar.search":    "Buscar pacientes, consultas...",
    "topbar.system":    "Sistema",
    "dash.title":       "Painel",
    "dash.today":       "Agenda de Hoje",
    "dash.alerts":      "Alertas Ativos",
    "dash.newPatient":  "Novo Paciente",
    "dash.newAppt":     "Nova Consulta",
    "dash.odontogram":  "Abrir Odontograma",
    "dash.history":     "Gerar Histórico",
    "dash.budget":      "Novo Orçamento",
    "dash.weekAppts":   "Consultas esta semana",
    "dash.treatments":  "Distribuição de tratamentos",
    "dash.revenue":     "Faturamento (6 meses)",
    "btn.save":         "Salvar",
    "btn.cancel":       "Cancelar",
    "btn.print":        "Imprimir",
    "btn.close":        "Fechar",
    "btn.add":          "Adicionar",
    "odonto.patient":   "Paciente",
    "odonto.select":    "Selecionar paciente...",
    "odonto.select_lbl":"Seleção",
    "odonto.caries":    "Cárie",
    "odonto.filling":   "Obturação",
    "odonto.eraser":    "Borracha",
    "odonto.adult":     "Adulto",
    "odonto.pediatric": "Pediátrico",
    "odonto.ai":        "IA",
    "pat.title":        "Pacientes",
    "pat.search":       "Buscar por nome ou CPF...",
    "pat.new":          "Novo Paciente",
    "agenda.title":     "Agenda Semanal",
    "agenda.newAppt":   "Nova Consulta",
    "agenda.prev":      "Anterior",
    "agenda.next":      "Próximo",
  },
};

// ─── Context ──────────────────────────────────────────────────────────────────
interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LangContext = createContext<LangContextType>({
  lang: "es",
  setLang: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const stored = localStorage.getItem("lang") as Lang | null;
    if (stored && ["es", "en", "pt"].includes(stored)) {
      setLangState(stored);
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };

  const t = (key: string): string =>
    TRANSLATIONS[lang][key] ?? TRANSLATIONS["es"][key] ?? key;

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
