"use client";

import React, { useState, useEffect } from "react";
import {
  Users,
  DollarSign,
  Package,
  ShieldCheck,
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  CheckCircle2,
  AlertTriangle,
  Minus,
} from "lucide-react";
import { useAuth } from "../auth-provider";

interface StaffMember {
  id: number;
  name: string;
  role: string;
  email: string;
  phone: string;
  status: "Activo" | "Inactivo";
}

interface ArancelItem {
  id: number;
  practica: string;
  categoria: string;
  particular: number;
  osde: number;
  swiss: number;
  galeno: number;
}

interface InventoryItem {
  id: number;
  nombre: string;
  categoria: string;
  stock: number;
  minStock: number;
  unidad: string;
  vencimiento: string;
}

const INITIAL_STAFF: StaffMember[] = [
  { id: 1, name: "Dr. Ricardo Pérez", role: "Odontólogo General", email: "ricardo@odontosys.com", phone: "11 4455-1010", status: "Activo" },
  { id: 2, name: "Dra. Ana López", role: "Ortodoncista", email: "ana@odontosys.com", phone: "11 4455-2020", status: "Activo" },
  { id: 3, name: "Dr. Martín Díaz", role: "Cirujano Maxilofacial", email: "martin@odontosys.com", phone: "11 4455-3030", status: "Activo" },
  { id: 4, name: "Laura Sánchez", role: "Asistente Dental", email: "laura@odontosys.com", phone: "11 4455-4040", status: "Activo" },
  { id: 5, name: "Carlos Ruiz", role: "Recepcionista", email: "carlos@odontosys.com", phone: "11 4455-5050", status: "Inactivo" },
];

const INITIAL_ARANCELES: ArancelItem[] = [
  { id: 1, practica: "Consulta Inicial / Diagnóstico", categoria: "Diagnóstico", particular: 25000, osde: 18500, swiss: 19000, galeno: 17500 },
  { id: 2, practica: "Limpieza Ultrasónica y Profilaxis", categoria: "Prevención", particular: 40000, osde: 32000, swiss: 34000, galeno: 30000 },
  { id: 3, practica: "Obturación Compuesta (Resina Fotocurable)", categoria: "Operatoria", particular: 48000, osde: 38000, swiss: 39500, galeno: 36000 },
  { id: 4, practica: "Extracción Simple", categoria: "Cirugía", particular: 45000, osde: 35000, swiss: 36500, galeno: 33000 },
  { id: 5, practica: "Endodoncia Unirradicular", categoria: "Endodoncia", particular: 95000, osde: 78000, swiss: 82000, galeno: 75000 },
  { id: 6, practica: "Endodoncia Multirradicular (Molar)", categoria: "Endodoncia", particular: 135000, osde: 110000, swiss: 115000, galeno: 105000 },
  { id: 7, practica: "Corona de Zirconio", categoria: "Prótesis", particular: 260000, osde: 210000, swiss: 220000, galeno: 195000 },
  { id: 8, practica: "Implante de Titanio (Fase Quirúrgica)", categoria: "Implantología", particular: 380000, osde: 310000, swiss: 325000, galeno: 290000 },
];

const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 1, nombre: "Resina Compuesta 3M Filtek A2 (Jeringa 4g)", categoria: "Operatoria", stock: 12, minStock: 5, unidad: "jeringas", vencimiento: "11/2027" },
  { id: 2, nombre: "Anestesia Carticaína 4% (Caja x 50 carpules)", categoria: "Anestesia", stock: 3, minStock: 4, unidad: "cajas", vencimiento: "08/2027" },
  { id: 3, nombre: "Guantes de Nitrilo Talle M (Caja x 100)", categoria: "Descartables", stock: 18, minStock: 6, unidad: "cajas", vencimiento: "05/2028" },
  { id: 4, nombre: "Implante Titanio 4.0 x 10mm Estéril", categoria: "Implantología", stock: 2, minStock: 4, unidad: "unidades", vencimiento: "12/2028" },
  { id: 5, nombre: "Ácido Grabador Fosfórico 37% (Jeringa)", categoria: "Operatoria", stock: 9, minStock: 4, unidad: "jeringas", vencimiento: "09/2027" },
  { id: 6, nombre: "Conos de Gutapercha Surtidos (Caja)", categoria: "Endodoncia", stock: 7, minStock: 3, unidad: "cajas", vencimiento: "04/2028" },
];

export default function AdminDashboard() {
  const { role } = useAuth();
  const [activeTab, setActiveTab] = useState(role === "contador" ? "aranceles" : "equipo");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(role === "contador" ? "aranceles" : "equipo");
  }, [role]);

  // Staff state
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>(INITIAL_STAFF);
  const [staffSearch, setStaffSearch] = useState("");
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);
  const [staffName, setStaffName] = useState("");
  const [staffRole, setStaffRole] = useState("Odontólogo General");
  const [staffEmail, setStaffEmail] = useState("");
  const [staffPhone, setStaffPhone] = useState("");
  const [staffStatus, setStaffStatus] = useState<"Activo" | "Inactivo">("Activo");

  // Aranceles state
  const [aranceles, setAranceles] = useState<ArancelItem[]>(INITIAL_ARANCELES);
  const [arancelSearch, setArancelSearch] = useState("");
  const [isArancelModalOpen, setIsArancelModalOpen] = useState(false);
  const [editingArancel, setEditingArancel] = useState<ArancelItem | null>(null);
  const [arancelPractica, setArancelPractica] = useState("");
  const [arancelCategoria, setArancelCategoria] = useState("Operatoria");
  const [arancelParticular, setArancelParticular] = useState("");
  const [arancelOsde, setArancelOsde] = useState("");
  const [arancelSwiss, setArancelSwiss] = useState("");
  const [arancelGaleno, setArancelGaleno] = useState("");

  // Inventario state
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [invSearch, setInvSearch] = useState("");
  const [isInvModalOpen, setIsInvModalOpen] = useState(false);
  const [editingInv, setEditingInv] = useState<InventoryItem | null>(null);
  const [invNombre, setInvNombre] = useState("");
  const [invCategoria, setInvCategoria] = useState("Descartables");
  const [invStock, setInvStock] = useState("");
  const [invMinStock, setInvMinStock] = useState("5");
  const [invUnidad, setInvUnidad] = useState("unidades");
  const [invVencimiento, setInvVencimiento] = useState("12/2027");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const allTabs = [
    { id: "equipo", label: "Equipo Médico y Staff", icon: Users, roles: ["admin"] },
    { id: "aranceles", label: "Aranceles y Obras Sociales", icon: DollarSign, roles: ["contador"] },
    { id: "inventario", label: "Inventario de Insumos", icon: Package, roles: ["admin"] },
  ];
  const tabs = allTabs.filter(t => t.roles.includes(role));

  // --- STAFF HANDLERS ---
  const openNewStaffModal = () => {
    setEditingStaff(null);
    setStaffName("");
    setStaffRole("Odontólogo General");
    setStaffEmail("");
    setStaffPhone("");
    setStaffStatus("Activo");
    setIsStaffModalOpen(true);
  };

  const openEditStaffModal = (member: StaffMember) => {
    setEditingStaff(member);
    setStaffName(member.name);
    setStaffRole(member.role);
    setStaffEmail(member.email);
    setStaffPhone(member.phone);
    setStaffStatus(member.status);
    setIsStaffModalOpen(true);
  };

  const handleSaveStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStaff) {
      setStaffMembers(prev =>
        prev.map(s =>
          s.id === editingStaff.id
            ? { ...s, name: staffName, role: staffRole, email: staffEmail, phone: staffPhone, status: staffStatus }
            : s
        )
      );
      showToast(`Datos de ${staffName} actualizados correctamente.`);
    } else {
      setStaffMembers(prev => [
        ...prev,
        {
          id: Date.now(),
          name: staffName,
          role: staffRole,
          email: staffEmail,
          phone: staffPhone || "11 4000-0000",
          status: staffStatus,
        },
      ]);
      showToast(`Miembro ${staffName} incorporado al equipo.`);
    }
    setIsStaffModalOpen(false);
  };

  const handleDeleteStaff = (id: number) => {
    const target = staffMembers.find(s => s.id === id);
    setStaffMembers(prev => prev.filter(s => s.id !== id));
    if (target) showToast(`${target.name} fue dado de baja.`);
  };

  // --- ARANCELES HANDLERS ---
  const openNewArancelModal = () => {
    setEditingArancel(null);
    setArancelPractica("");
    setArancelCategoria("Operatoria");
    setArancelParticular("");
    setArancelOsde("");
    setArancelSwiss("");
    setArancelGaleno("");
    setIsArancelModalOpen(true);
  };

  const openEditArancelModal = (item: ArancelItem) => {
    setEditingArancel(item);
    setArancelPractica(item.practica);
    setArancelCategoria(item.categoria);
    setArancelParticular(String(item.particular));
    setArancelOsde(String(item.osde));
    setArancelSwiss(String(item.swiss));
    setArancelGaleno(String(item.galeno));
    setIsArancelModalOpen(true);
  };

  const handleSaveArancel = (e: React.FormEvent) => {
    e.preventDefault();
    const part = Number(arancelParticular) || 0;
    const osde = Number(arancelOsde) || Math.round(part * 0.8);
    const swiss = Number(arancelSwiss) || Math.round(part * 0.82);
    const galeno = Number(arancelGaleno) || Math.round(part * 0.78);

    if (editingArancel) {
      setAranceles(prev =>
        prev.map(a =>
          a.id === editingArancel.id
            ? { ...a, practica: arancelPractica, categoria: arancelCategoria, particular: part, osde, swiss, galeno }
            : a
        )
      );
      showToast(`Arancel "${arancelPractica}" actualizado.`);
    } else {
      setAranceles(prev => [
        ...prev,
        {
          id: Date.now(),
          practica: arancelPractica,
          categoria: arancelCategoria,
          particular: part,
          osde,
          swiss,
          galeno,
        },
      ]);
      showToast(`Nueva práctica "${arancelPractica}" agregada al nomenclador.`);
    }
    setIsArancelModalOpen(false);
  };

  const handleDeleteArancel = (id: number) => {
    setAranceles(prev => prev.filter(a => a.id !== id));
    showToast("Práctica eliminada del listado de aranceles.");
  };

  // --- INVENTARIO HANDLERS ---
  const openNewInvModal = () => {
    setEditingInv(null);
    setInvNombre("");
    setInvCategoria("Descartables");
    setInvStock("10");
    setInvMinStock("4");
    setInvUnidad("unidades");
    setInvVencimiento("12/2027");
    setIsInvModalOpen(true);
  };

  const openEditInvModal = (item: InventoryItem) => {
    setEditingInv(item);
    setInvNombre(item.nombre);
    setInvCategoria(item.categoria);
    setInvStock(String(item.stock));
    setInvMinStock(String(item.minStock));
    setInvUnidad(item.unidad);
    setInvVencimiento(item.vencimiento);
    setIsInvModalOpen(true);
  };

  const handleSaveInv = (e: React.FormEvent) => {
    e.preventDefault();
    const st = Math.max(0, Number(invStock) || 0);
    const minSt = Math.max(1, Number(invMinStock) || 1);

    if (editingInv) {
      setInventory(prev =>
        prev.map(i =>
          i.id === editingInv.id
            ? { ...i, nombre: invNombre, categoria: invCategoria, stock: st, minStock: minSt, unidad: invUnidad, vencimiento: invVencimiento }
            : i
        )
      );
      showToast(`Insumo "${invNombre}" actualizado.`);
    } else {
      setInventory(prev => [
        ...prev,
        {
          id: Date.now(),
          nombre: invNombre,
          categoria: invCategoria,
          stock: st,
          minStock: minSt,
          unidad: invUnidad,
          vencimiento: invVencimiento,
        },
      ]);
      showToast(`Insumo "${invNombre}" incorporado al inventario.`);
    }
    setIsInvModalOpen(false);
  };

  const adjustStock = (id: number, delta: number) => {
    setInventory(prev =>
      prev.map(item => (item.id === id ? { ...item, stock: Math.max(0, item.stock + delta) } : item))
    );
  };

  const handleDeleteInv = (id: number) => {
    setInventory(prev => prev.filter(i => i.id !== id));
    showToast("Insumo eliminado del inventario.");
  };

  // Filtered lists
  const filteredStaff = staffMembers.filter(
    s =>
      s.name.toLowerCase().includes(staffSearch.toLowerCase()) ||
      s.role.toLowerCase().includes(staffSearch.toLowerCase()) ||
      s.email.toLowerCase().includes(staffSearch.toLowerCase())
  );

  const filteredAranceles = aranceles.filter(
    a =>
      a.practica.toLowerCase().includes(arancelSearch.toLowerCase()) ||
      a.categoria.toLowerCase().includes(arancelSearch.toLowerCase())
  );

  const filteredInventory = inventory.filter(
    i =>
      i.nombre.toLowerCase().includes(invSearch.toLowerCase()) ||
      i.categoria.toLowerCase().includes(invSearch.toLowerCase())
  );

  const lowStockCount = inventory.filter(i => i.stock <= i.minStock).length;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
      {/* Header */}
      <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <ShieldCheck className="text-[#1B4F8A] dark:text-blue-400" />
            Centro de Administración
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Gestiona el personal clínico, el nomenclador de aranceles por obra social y el stock de insumos.
          </p>
        </div>

        {toast && (
          <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 px-3.5 py-2 rounded-[10px] flex items-center gap-2 text-xs font-semibold animate-in fade-in duration-200">
            <CheckCircle2 size={16} className="text-[#27AE60] shrink-0" />
            <span>{toast}</span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto scrollbar-hide border-b border-slate-200 dark:border-slate-800 px-4 pt-2 shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-all cursor-pointer ${
              activeTab === tab.id
                ? "border-[#1B4F8A] dark:border-blue-400 text-[#1B4F8A] dark:text-blue-400"
                : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700"
            }`}
          >
            <tab.icon size={16} className={activeTab === tab.id ? "text-[#1B4F8A] dark:text-blue-400" : "text-slate-400"} />
            <span>{tab.label}</span>
            {tab.id === "inventario" && lowStockCount > 0 && (
              <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400">
                {lowStockCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* TAB 1: EQUIPO MÉDICO Y STAFF */}
        {activeTab === "equipo" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="relative w-full sm:w-80">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={staffSearch}
                  onChange={(e) => setStaffSearch(e.target.value)}
                  placeholder="Buscar por nombre, rol o email..."
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none"
                />
              </div>
              <button
                onClick={openNewStaffModal}
                className="flex items-center gap-2 bg-[#1B4F8A] text-white px-4 py-2 rounded-[8px] text-sm font-medium hover:bg-blue-800 transition-colors shrink-0 cursor-pointer shadow-sm"
              >
                <Plus size={16} /> Nuevo Miembro
              </button>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 rounded-[12px] overflow-hidden overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Nombre</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Rol / Especialidad</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Contacto</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Estado</th>
                    <th className="px-6 py-3 text-right text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 bg-white dark:bg-slate-900">
                  {filteredStaff.map((staff) => (
                    <tr key={staff.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                      <td className="px-6 py-4 font-semibold text-sm text-slate-800 dark:text-slate-200">{staff.name}</td>
                      <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{staff.role}</td>
                      <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                        <div>{staff.email}</div>
                        <div className="text-xs text-slate-400">{staff.phone}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2.5 py-1 text-xs font-bold rounded-md uppercase ${
                            staff.status === "Activo"
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                              : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                          }`}
                        >
                          {staff.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => openEditStaffModal(staff)}
                            className="p-1.5 text-slate-400 hover:text-[#1B4F8A] dark:hover:text-blue-400 transition-colors cursor-pointer"
                            title="Editar miembro"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteStaff(staff.id)}
                            className="p-1.5 text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                            title="Dar de baja"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: ARANCELES Y OBRAS SOCIALES */}
        {activeTab === "aranceles" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="relative w-full sm:w-80">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={arancelSearch}
                  onChange={(e) => setArancelSearch(e.target.value)}
                  placeholder="Buscar práctica o categoría..."
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none"
                />
              </div>
              <button
                onClick={openNewArancelModal}
                className="flex items-center gap-2 bg-[#1B4F8A] text-white px-4 py-2 rounded-[8px] text-sm font-medium hover:bg-blue-800 transition-colors shrink-0 cursor-pointer shadow-sm"
              >
                <Plus size={16} /> Nueva Práctica
              </button>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 rounded-[12px] overflow-hidden overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Práctica Odontológica</th>
                    <th className="px-4 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Categoría</th>
                    <th className="px-6 py-3 text-xs font-bold text-[#1B4F8A] dark:text-blue-400 uppercase bg-blue-50/50 dark:bg-slate-800">Particular</th>
                    <th className="px-5 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">OSDE</th>
                    <th className="px-5 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Swiss Medical</th>
                    <th className="px-5 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Galeno</th>
                    <th className="px-6 py-3 text-right text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 bg-white dark:bg-slate-900">
                  {filteredAranceles.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                      <td className="px-6 py-4 font-semibold text-sm text-slate-800 dark:text-slate-200">{item.practica}</td>
                      <td className="px-4 py-4">
                        <span className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {item.categoria}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold text-sm text-[#1B4F8A] dark:text-blue-400 bg-blue-50/30 dark:bg-slate-800/40">
                        $ {item.particular.toLocaleString("es-AR")}
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                        $ {item.osde.toLocaleString("es-AR")}
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                        $ {item.swiss.toLocaleString("es-AR")}
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                        $ {item.galeno.toLocaleString("es-AR")}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => openEditArancelModal(item)}
                            className="p-1.5 text-slate-400 hover:text-[#1B4F8A] dark:hover:text-blue-400 transition-colors cursor-pointer"
                            title="Editar arancel"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteArancel(item.id)}
                            className="p-1.5 text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                            title="Eliminar práctica"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-400">
              Nota: Los valores sirven como base para el generador de presupuestos y planes de cuotas.
            </p>
          </div>
        )}

        {/* TAB 3: INVENTARIO DE INSUMOS */}
        {activeTab === "inventario" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="relative w-full sm:w-80">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={invSearch}
                  onChange={(e) => setInvSearch(e.target.value)}
                  placeholder="Buscar insumo o categoría..."
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-[#2E86C1] focus:border-[#2E86C1] outline-none"
                />
              </div>
              <button
                onClick={openNewInvModal}
                className="flex items-center gap-2 bg-[#1B4F8A] text-white px-4 py-2 rounded-[8px] text-sm font-medium hover:bg-blue-800 transition-colors shrink-0 cursor-pointer shadow-sm"
              >
                <Plus size={16} /> Nuevo Insumo
              </button>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 rounded-[12px] overflow-hidden overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Insumo / Material</th>
                    <th className="px-4 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Categoría</th>
                    <th className="px-5 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Stock Actual</th>
                    <th className="px-4 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Estado</th>
                    <th className="px-4 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Vencimiento</th>
                    <th className="px-6 py-3 text-right text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 bg-white dark:bg-slate-900">
                  {filteredInventory.map((item) => {
                    const isLow = item.stock <= item.minStock;
                    return (
                      <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                        <td className="px-6 py-4 font-semibold text-sm text-slate-800 dark:text-slate-200">{item.nombre}</td>
                        <td className="px-4 py-4">
                          <span className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {item.categoria}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => adjustStock(item.id, -1)}
                              className="w-6 h-6 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 cursor-pointer"
                              title="Descontar 1"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-sm font-bold text-slate-800 dark:text-slate-100 min-w-[70px] text-center">
                              {item.stock} {item.unidad}
                            </span>
                            <button
                              onClick={() => adjustStock(item.id, 1)}
                              className="w-6 h-6 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 cursor-pointer"
                              title="Sumar 1"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          {isLow ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold rounded bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
                              <AlertTriangle size={12} /> Reponer (Mín. {item.minStock})
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold rounded bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                              Óptimo
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-sm text-slate-600 dark:text-slate-400">{item.vencimiento}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => openEditInvModal(item)}
                              className="p-1.5 text-slate-400 hover:text-[#1B4F8A] dark:hover:text-blue-400 transition-colors cursor-pointer"
                              title="Editar insumo"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteInv(item.id)}
                              className="p-1.5 text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                              title="Eliminar insumo"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* MODAL 1: NUEVO / EDITAR MIEMBRO DEL STAFF */}
      {isStaffModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={() => setIsStaffModalOpen(false)} />
          <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[16px] shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-800/50">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                {editingStaff ? "Editar Miembro del Equipo" : "Incorporar Nuevo Miembro"}
              </h3>
              <button onClick={() => setIsStaffModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveStaff} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Nombre y Apellido *</label>
                <input
                  type="text"
                  required
                  value={staffName}
                  onChange={(e) => setStaffName(e.target.value)}
                  placeholder="Ej. Dra. Valeria Sosa"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Rol / Especialidad</label>
                  <select
                    value={staffRole}
                    onChange={(e) => setStaffRole(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  >
                    <option>Odontólogo General</option>
                    <option>Ortodoncista</option>
                    <option>Endodoncista</option>
                    <option>Cirujano Maxilofacial</option>
                    <option>Implantólogo</option>
                    <option>Odontopediatra</option>
                    <option>Asistente Dental</option>
                    <option>Recepcionista</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Estado</label>
                  <select
                    value={staffStatus}
                    onChange={(e) => setStaffStatus(e.target.value as "Activo" | "Inactivo")}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  >
                    <option value="Activo">Activo</option>
                    <option value="Inactivo">Inactivo</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Correo Electrónico *</label>
                <input
                  type="email"
                  required
                  value={staffEmail}
                  onChange={(e) => setStaffEmail(e.target.value)}
                  placeholder="profesional@odontosys.com"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Teléfono</label>
                <input
                  type="text"
                  value={staffPhone}
                  onChange={(e) => setStaffPhone(e.target.value)}
                  placeholder="11 5555-0000"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsStaffModalOpen(false)}
                  className="px-4 py-2 rounded-[8px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-[8px] text-sm font-semibold text-white bg-[#1B4F8A] hover:bg-blue-800 cursor-pointer"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: NUEVA / EDITAR PRÁCTICA Y ARANCELES */}
      {isArancelModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={() => setIsArancelModalOpen(false)} />
          <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[16px] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-800/50">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                {editingArancel ? "Actualizar Arancel de Práctica" : "Nueva Práctica Odontológica"}
              </h3>
              <button onClick={() => setIsArancelModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveArancel} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Nombre de la Práctica *</label>
                  <input
                    type="text"
                    required
                    value={arancelPractica}
                    onChange={(e) => setArancelPractica(e.target.value)}
                    placeholder="Ej. Blanqueamiento Ambulatorio"
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Categoría</label>
                  <select
                    value={arancelCategoria}
                    onChange={(e) => setArancelCategoria(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  >
                    <option>Diagnóstico</option>
                    <option>Prevención</option>
                    <option>Operatoria</option>
                    <option>Endodoncia</option>
                    <option>Cirugía</option>
                    <option>Prótesis</option>
                    <option>Implantología</option>
                    <option>Ortodoncia</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#1B4F8A] dark:text-blue-400 uppercase">Arancel Particular ($) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={arancelParticular}
                    onChange={(e) => setArancelParticular(e.target.value)}
                    placeholder="45000"
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-bold outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Convenio OSDE ($)</label>
                  <input
                    type="number"
                    value={arancelOsde}
                    onChange={(e) => setArancelOsde(e.target.value)}
                    placeholder="Auto (80%)"
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Convenio Swiss Medical ($)</label>
                  <input
                    type="number"
                    value={arancelSwiss}
                    onChange={(e) => setArancelSwiss(e.target.value)}
                    placeholder="Auto (82%)"
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Convenio Galeno ($)</label>
                  <input
                    type="number"
                    value={arancelGaleno}
                    onChange={(e) => setArancelGaleno(e.target.value)}
                    placeholder="Auto (78%)"
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsArancelModalOpen(false)}
                  className="px-4 py-2 rounded-[8px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-[8px] text-sm font-semibold text-white bg-[#1B4F8A] hover:bg-blue-800 cursor-pointer"
                >
                  Guardar Arancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: NUEVO / EDITAR INSUMO DE INVENTARIO */}
      {isInvModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={() => setIsInvModalOpen(false)} />
          <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[16px] shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-800/50">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                {editingInv ? "Editar Insumo Odontológico" : "Registrar Nuevo Insumo"}
              </h3>
              <button onClick={() => setIsInvModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveInv} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Nombre del Insumo / Material *</label>
                <input
                  type="text"
                  required
                  value={invNombre}
                  onChange={(e) => setInvNombre(e.target.value)}
                  placeholder="Ej. Ionómero Vítreo Fuji IX"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Categoría</label>
                  <select
                    value={invCategoria}
                    onChange={(e) => setInvCategoria(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  >
                    <option>Descartables</option>
                    <option>Operatoria</option>
                    <option>Anestesia</option>
                    <option>Endodoncia</option>
                    <option>Implantología</option>
                    <option>Esterilización</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Unidad</label>
                  <select
                    value={invUnidad}
                    onChange={(e) => setInvUnidad(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  >
                    <option value="unidades">unidades</option>
                    <option value="cajas">cajas</option>
                    <option value="jeringas">jeringas</option>
                    <option value="frascos">frascos</option>
                    <option value="kits">kits</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Stock Actual *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={invStock}
                    onChange={(e) => setInvStock(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-bold outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Stock Mínimo</label>
                  <input
                    type="number"
                    min={1}
                    value={invMinStock}
                    onChange={(e) => setInvMinStock(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Vencimiento</label>
                  <input
                    type="text"
                    value={invVencimiento}
                    onChange={(e) => setInvVencimiento(e.target.value)}
                    placeholder="MM/AAAA"
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsInvModalOpen(false)}
                  className="px-4 py-2 rounded-[8px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-[8px] text-sm font-semibold text-white bg-[#1B4F8A] hover:bg-blue-800 cursor-pointer"
                >
                  Guardar Insumo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
