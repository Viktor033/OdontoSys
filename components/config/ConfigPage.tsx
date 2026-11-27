"use client";

import React, { useState, useRef, useEffect } from "react";
import { Settings, Building2, Bell, CreditCard, MessageSquare, Shield, Save, Upload, CheckCircle2, Trash2, User } from "lucide-react";

const STORAGE_CLINIC_BRAND_KEY = "odontosys_clinic_brand_v1";

export interface ClinicBranding {
  clinicName: string;
  ownerName: string;
  logoDataUrl: string | null;
  ownerPhotoDataUrl: string | null;
  phone: string;
  email: string;
  address: string;
}

export const DEFAULT_CLINIC_BRANDING: ClinicBranding = {
  clinicName: "Consultorio Dr. Pérez",
  ownerName: "Dr. Ricardo Pérez",
  logoDataUrl: null,
  ownerPhotoDataUrl: null,
  phone: "+54 9 11 4455-6677",
  email: "contacto@odontoperez.com",
  address: "Av. Corrientes 1234, Piso 5, CABA",
};

export function loadClinicBranding(): ClinicBranding {
  if (typeof window === "undefined") return DEFAULT_CLINIC_BRANDING;
  try {
    const raw = localStorage.getItem(STORAGE_CLINIC_BRAND_KEY);
    if (!raw) return DEFAULT_CLINIC_BRANDING;
    return { ...DEFAULT_CLINIC_BRANDING, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_CLINIC_BRANDING;
  }
}

export function saveClinicBranding(data: ClinicBranding) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_CLINIC_BRAND_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event("odontosys-branding-updated"));
}

export default function ConfigPage() {
  const [activeSection, setActiveSection] = useState("clinica");
  const [savedToast, setSavedToast] = useState(false);
  const [branding, setBranding] = useState<ClinicBranding>(DEFAULT_CLINIC_BRANDING);

  const logoInputRef = useRef<HTMLInputElement>(null);
  const ownerInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setBranding(loadClinicBranding());
  }, []);

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "logoDataUrl" | "ownerPhotoDataUrl"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : null;
      setBranding(prev => {
        const updated = { ...prev, [field]: result };
        saveClinicBranding(updated);
        return updated;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = (field: "logoDataUrl" | "ownerPhotoDataUrl") => {
    setBranding(prev => {
      const updated = { ...prev, [field]: null };
      saveClinicBranding(updated);
      return updated;
    });
  };

  // Notification settings state
  const [notifSettings, setNotifSettings] = useState({
    whatsappTurnos24h: true,
    whatsappCuotasPorVencer: true,
    emailResumenFacturacion: true,
    alertaStockCritico: true,
    alertaCancelacionTurno: true,
    sonidoNotificaciones: false,
    diasAnticipacionCuota: 3,
    horaEnvioRecordatorios: "09:00",
  });

  const toggleNotif = (key: keyof typeof notifSettings) => {
    setNotifSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSaveConfig = () => {
    saveClinicBranding(branding);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const menu = [
    { id: "clinica", label: "Perfil de la Clínica", icon: Building2 },
    { id: "mensajes", label: "Plantillas de WhatsApp", icon: MessageSquare },
    { id: "notificaciones", label: "Notificaciones", icon: Bell },
    { id: "seguridad", label: "Seguridad y Accesos", icon: Shield },
    { id: "suscripcion", label: "Mi Plan (OdontoSys)", icon: CreditCard },
  ];

  return (
    <div className="flex flex-col h-full gap-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-900 p-5 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm transition-colors shrink-0">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Settings className="text-[#1B4F8A] dark:text-blue-400" />
            Configuración del Sistema
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Personaliza tu consultorio, automatizaciones y tu suscripción.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {savedToast && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold bg-green-100 dark:bg-green-900/30 text-[#27AE60]">
              <CheckCircle2 size={15} /> Configuración guardada
            </span>
          )}
          <button
            onClick={handleSaveConfig}
            className="flex items-center gap-2 bg-[#1B4F8A] text-white px-5 py-2.5 rounded-[10px] text-sm font-medium hover:bg-blue-800 transition-all shadow-sm w-full sm:w-auto justify-center cursor-pointer"
          >
            <Save size={18} />
            Guardar Cambios
          </button>
        </div>
      </div>

      {/* Main Layout: Sidebar + Content */}
      <div className="flex flex-col md:flex-row flex-1 bg-white dark:bg-slate-900 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
        
        {/* Settings Sidebar */}
        <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 p-4 shrink-0 bg-slate-50/50 dark:bg-slate-900/50 overflow-x-auto md:overflow-y-auto">
          <nav className="flex md:flex-col gap-1">
            {menu.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium transition-colors whitespace-nowrap md:whitespace-normal
                  ${activeSection === item.id 
                    ? "bg-[#1B4F8A]/10 dark:bg-blue-900/30 text-[#1B4F8A] dark:text-blue-400" 
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
              >
                <item.icon size={18} className={activeSection === item.id ? "text-[#1B4F8A] dark:text-blue-400" : "text-slate-400"} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content Area */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto">
          
          {/* SECTION: PERFIL DE LA CLÍNICA */}
          {activeSection === "clinica" && (
            <div className="max-w-2xl animate-in fade-in duration-300">
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6">
                Identidad Visual e Información General
              </h2>

              {/* Inputs ocultos para subir archivos */}
              <input
                ref={logoInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                className="hidden"
                onChange={(e) => handleImageUpload(e, "logoDataUrl")}
              />
              <input
                ref={ownerInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => handleImageUpload(e, "ownerPhotoDataUrl")}
              />

              {/* Tarjetas de carga: 1) Logo del Consultorio y 2) Foto del Dueño / Director */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                {/* 1. Logo del Consultorio */}
                <div className="p-4 rounded-[12px] border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center gap-4">
                  <div
                    onClick={() => logoInputRef.current?.click()}
                    className="w-20 h-20 rounded-2xl bg-white dark:bg-slate-800 border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center text-slate-400 cursor-pointer hover:border-[#2E86C1] overflow-hidden shrink-0 transition-colors"
                    title="Hacé clic para seleccionar imagen"
                  >
                    {branding.logoDataUrl ? (
                      <img
                        src={branding.logoDataUrl}
                        alt="Logo Clínica"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <>
                        <Upload size={22} className="mb-1" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Logo</span>
                      </>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                      Logo del Consultorio
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Se muestra en la esquina superior de la barra lateral.
                    </p>
                    <div className="flex items-center gap-3 mt-2.5">
                      <button
                        type="button"
                        onClick={() => logoInputRef.current?.click()}
                        className="text-xs font-bold text-[#2E86C1] dark:text-blue-400 hover:underline cursor-pointer"
                      >
                        {branding.logoDataUrl ? "Cambiar logo" : "Subir imagen"}
                      </button>
                      {branding.logoDataUrl && (
                        <button
                          type="button"
                          onClick={() => handleRemoveImage("logoDataUrl")}
                          className="text-xs font-semibold text-red-500 hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 size={12} /> Quitar
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* 2. Foto del Dueño / Profesional */}
                <div className="p-4 rounded-[12px] border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center gap-4">
                  <div
                    onClick={() => ownerInputRef.current?.click()}
                    className="w-20 h-20 rounded-full bg-white dark:bg-slate-800 border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center text-slate-400 cursor-pointer hover:border-[#2E86C1] overflow-hidden shrink-0 transition-colors"
                    title="Hacé clic para subir foto del profesional"
                  >
                    {branding.ownerPhotoDataUrl ? (
                      <img
                        src={branding.ownerPhotoDataUrl}
                        alt="Foto Profesional"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <>
                        <User size={22} className="mb-1" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Foto</span>
                      </>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                      Foto del Dueño / Director
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Se muestra en el perfil activo de la barra lateral y superior.
                    </p>
                    <div className="flex items-center gap-3 mt-2.5">
                      <button
                        type="button"
                        onClick={() => ownerInputRef.current?.click()}
                        className="text-xs font-bold text-[#2E86C1] dark:text-blue-400 hover:underline cursor-pointer"
                      >
                        {branding.ownerPhotoDataUrl ? "Cambiar foto" : "Subir foto"}
                      </button>
                      {branding.ownerPhotoDataUrl && (
                        <button
                          type="button"
                          onClick={() => handleRemoveImage("ownerPhotoDataUrl")}
                          className="text-xs font-semibold text-red-500 hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 size={12} /> Quitar
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nombre de la Clínica</label>
                  <input
                    type="text"
                    value={branding.clinicName}
                    onChange={(e) => setBranding(prev => ({ ...prev, clinicName: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nombre del Dueño / Director Médico</label>
                  <input
                    type="text"
                    value={branding.ownerName}
                    onChange={(e) => setBranding(prev => ({ ...prev, ownerName: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Teléfono Principal</label>
                  <input
                    type="tel"
                    value={branding.phone}
                    onChange={(e) => setBranding(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email de Contacto</label>
                  <input
                    type="email"
                    value={branding.email}
                    onChange={(e) => setBranding(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none text-sm"
                  />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Dirección</label>
                  <input
                    type="text"
                    value={branding.address}
                    onChange={(e) => setBranding(prev => ({ ...prev, address: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* SECTION: PLANTILLAS WHATSAPP */}
          {activeSection === "mensajes" && (
            <div className="max-w-3xl animate-in fade-in duration-300">
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">Automatización de WhatsApp</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Configura los mensajes predeterminados que el sistema enviará a tus pacientes.</p>

              <div className="space-y-6">
                <div className="p-5 border border-slate-200 dark:border-slate-800 rounded-[10px] bg-slate-50/50 dark:bg-slate-800/30">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Recordatorio de Turno (24hs antes)</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-slate-500">Activo</span>
                      <div className="w-10 h-5 bg-[#27AE60] rounded-full relative cursor-pointer">
                        <div className="absolute right-1 top-0.5 w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <textarea 
                    defaultValue="Hola {{nombre_paciente}}, te recordamos tu turno en la clínica odontológica para el día {{fecha}} a las {{hora}}. Por favor, confírmanos tu asistencia. ¡Gracias!"
                    className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-sm min-h-[100px] outline-none focus:border-[#2E86C1]"
                  />
                  <p className="text-xs text-slate-400 mt-2">Variables disponibles: <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded text-[#2E86C1]">{"{{nombre_paciente}}"}</code> <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded text-[#2E86C1]">{"{{fecha}}"}</code> <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded text-[#2E86C1]">{"{{hora}}"}</code></p>
                </div>

                <div className="p-5 border border-slate-200 dark:border-slate-800 rounded-[10px] bg-slate-50/50 dark:bg-slate-800/30">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Mensaje de Bienvenida (Nuevos Pacientes)</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-slate-500">Activo</span>
                      <div className="w-10 h-5 bg-[#27AE60] rounded-full relative cursor-pointer">
                        <div className="absolute right-1 top-0.5 w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <textarea 
                    defaultValue="¡Hola {{nombre_paciente}}! Bienvenido/a a nuestro consultorio. Estamos felices de que nos hayas elegido para cuidar tu salud bucal."
                    className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-sm min-h-[80px] outline-none focus:border-[#2E86C1]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* SECTION: SUSCRIPCION */}
          {activeSection === "suscripcion" && (
            <div className="max-w-2xl animate-in fade-in duration-300">
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6">Plan y Facturación</h2>
              
              <div className="bg-gradient-to-br from-[#1B4F8A] to-[#2E86C1] p-6 rounded-[12px] text-white shadow-md relative overflow-hidden mb-8">
                <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
                  <Shield size={120} className="-mr-10 -mt-10" />
                </div>
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-blue-100 font-medium text-sm uppercase tracking-wider mb-1">Plan Actual</h3>
                      <div className="text-3xl font-bold">Pro Edition</div>
                    </div>
                    <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold backdrop-blur-sm border border-white/30">
                      Activo
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 border-t border-blue-400/30 pt-4">
                    <div>
                      <p className="text-blue-100 text-xs">Próximo cobro</p>
                      <p className="font-semibold text-sm">15 de Junio, 2026</p>
                    </div>
                    <div>
                      <p className="text-blue-100 text-xs">Monto</p>
                      <p className="font-semibold text-sm">$ 49.99 USD / mes</p>
                    </div>
                  </div>
                </div>
              </div>

              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4">Método de Pago</h3>
              <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-800 rounded-[8px] bg-white dark:bg-slate-900">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-slate-100 dark:bg-slate-800 rounded flex items-center justify-center">
                    <span className="font-bold text-xs italic text-[#1A1F71]">VISA</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Termina en 4242</p>
                    <p className="text-xs text-slate-500">Expira 12/28</p>
                  </div>
                </div>
                <button className="text-sm font-medium text-[#2E86C1] hover:text-[#1B4F8A]">Actualizar</button>
              </div>

            </div>
          )}
          
          {/* SECTION: NOTIFICACIONES */}
          {activeSection === "notificaciones" && (
            <div className="max-w-3xl animate-in fade-in duration-300 space-y-6">
              <div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                  Configuración de Notificaciones y Alertas Automáticas
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Define qué alertas recibe cada rol (Admin, Secretaria y Contador) y los avisos automáticos a pacientes.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    key: "whatsappTurnos24h" as const,
                    title: "Recordatorio automático de Turno por WhatsApp (24 hs antes)",
                    desc: "Envía confirmación automática al paciente y actualiza el estado en la Agenda de Secretaría.",
                    badge: "Secretaria / Pacientes",
                  },
                  {
                    key: "whatsappCuotasPorVencer" as const,
                    title: "Aviso de Vencimiento de Cuota de Tratamiento",
                    desc: "Notifica al paciente y alerta en recepción cuando una cuota financiada está próxima a vencer.",
                    badge: "Secretaria / Contador",
                  },
                  {
                    key: "alertaCancelacionTurno" as const,
                    title: "Alerta inmediata por Cancelación o Reprogramación de Turno",
                    desc: "Muestra notificación en la campana superior cuando un paciente cancela un turno agendado.",
                    badge: "Admin / Secretaria",
                  },
                  {
                    key: "alertaStockCritico" as const,
                    title: "Alerta de Stock Crítico de Insumos Odontológicos",
                    desc: "Notifica cuando un material del inventario llega o baja de su stock mínimo configurado.",
                    badge: "Admin",
                  },
                  {
                    key: "emailResumenFacturacion" as const,
                    title: "Reporte Mensual de Facturación Real y Saldos en Cuotas",
                    desc: "Envía el cierre contable con todos los recibos cobrados y cuotas pendientes al Contador.",
                    badge: "Contador / Admin",
                  },
                ].map((item) => {
                  const active = notifSettings[item.key];
                  return (
                    <div
                      key={item.key}
                      className="p-4 border border-slate-200 dark:border-slate-800 rounded-[12px] bg-slate-50/50 dark:bg-slate-800/30 flex items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">{item.title}</h3>
                          <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-blue-100 dark:bg-slate-800 text-[#1B4F8A] dark:text-blue-400">
                            {item.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleNotif(item.key)}
                        className={`w-11 h-6 rounded-full relative transition-colors shrink-0 cursor-pointer ${
                          active ? "bg-[#27AE60]" : "bg-slate-300 dark:bg-slate-700"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                            active ? "right-0.5" : "left-0.5"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Parámetros de horario y anticipación */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 border border-slate-200 dark:border-slate-800 rounded-[12px] bg-white dark:bg-slate-900 space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">
                    Días de anticipación para aviso de Cuota
                  </label>
                  <select
                    value={notifSettings.diasAnticipacionCuota}
                    onChange={(e) =>
                      setNotifSettings(prev => ({ ...prev, diasAnticipacionCuota: Number(e.target.value) }))
                    }
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  >
                    <option value={1}>1 día antes del vencimiento</option>
                    <option value={3}>3 días antes del vencimiento</option>
                    <option value={5}>5 días antes del vencimiento</option>
                    <option value={7}>7 días antes del vencimiento</option>
                  </select>
                </div>

                <div className="p-4 border border-slate-200 dark:border-slate-800 rounded-[12px] bg-white dark:bg-slate-900 space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">
                    Horario de envío automático de recordatorios
                  </label>
                  <input
                    type="time"
                    value={notifSettings.horaEnvioRecordatorios}
                    onChange={(e) =>
                      setNotifSettings(prev => ({ ...prev, horaEnvioRecordatorios: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* PLACEHOLDER FOR SEGURIDAD */}
          {activeSection === "seguridad" && (
            <div className="max-w-2xl animate-in fade-in duration-300 space-y-4">
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Seguridad y Permisos por Rol</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                El control de acceso basado en roles (RBAC) se encuentra activo para los 3 perfiles del consultorio:
              </p>
              <div className="space-y-3 text-xs">
                <div className="p-4 rounded-[10px] border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                  <strong className="text-slate-800 dark:text-slate-100 block mb-1">1. Admin / Director Médico (admin@odontosys.com)</strong>
                  Acceso a Dashboard, Odontograma, Historiales, Pacientes, Staff, Inventario y Configuración.
                </div>
                <div className="p-4 rounded-[10px] border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                  <strong className="text-slate-800 dark:text-slate-100 block mb-1">2. Secretaria / Recepción (secretaria@odontosys.com)</strong>
                  Acceso exclusivo a Agenda Semanal, Cobro de Turnos y Directorio de Pacientes.
                </div>
                <div className="p-4 rounded-[10px] border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                  <strong className="text-slate-800 dark:text-slate-100 block mb-1">3. Contador / Finanzas (contador@odontosys.com)</strong>
                  Acceso exclusivo a Métricas de Facturación Mensual, Saldos en Cuotas y Aranceles/Convenios.
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
