"use client";

import React, { useState, useEffect } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend
} from "recharts";
import { TrendingUp, Users, CalendarX, DollarSign, Download, CreditCard } from "lucide-react";
import { getMonthlyFinancialSummary } from "../finance/clinicFinanceStore";

export default function MetricsDashboard() {
  const [timeRange, setTimeRange] = useState("Mes Actual");
  const [summary, setSummary] = useState(() => getMonthlyFinancialSummary());

  useEffect(() => {
    setSummary(getMonthlyFinancialSummary());
    const handleSync = () => setSummary(getMonthlyFinancialSummary());
    window.addEventListener("clinic-finance-updated", handleSync);
    return () => window.removeEventListener("clinic-finance-updated", handleSync);
  }, []);

  // --- DYNAMIC KPIs ---
  const kpis = [
    {
      title: "Recaudado del Mes (Real)",
      value: `$ ${summary.totalMonthlyRevenue.toLocaleString("es-AR")}`,
      trend: `+$ ${summary.collectedFromAppointments.toLocaleString("es-AR")} en turnos`,
      isPositive: true,
      icon: DollarSign,
    },
    {
      title: "Saldo en Cuotas por Cobrar",
      value: `$ ${summary.pendingInInstallments.toLocaleString("es-AR")}`,
      trend: "Financiado en agenda",
      isPositive: true,
      icon: CreditCard,
    },
    {
      title: "Turnos Asistidos / Confirmados",
      value: `${summary.attendedCount} / ${summary.confirmedCount}`,
      trend: `de ${summary.totalAppointments} agendados`,
      isPositive: true,
      icon: Users,
    },
    {
      title: "Turnos Cancelados",
      value: `${summary.cancelledCount}`,
      trend: `${Math.round((summary.cancelledCount / Math.max(1, summary.totalAppointments)) * 100)}% del total`,
      isPositive: summary.cancelledCount <= 1,
      icon: CalendarX,
    },
  ];

  const ingresosData = [
    { name: "Ene", ingresos: 940000 },
    { name: "Feb", ingresos: 898000 },
    { name: "Mar", ingresos: 1120000 },
    { name: "Abr", ingresos: 1080000 },
    { name: "May (Actual)", ingresos: summary.totalMonthlyRevenue },
  ];

  const osData = [
    { name: "OSDE", value: 400 },
    { name: "Swiss Medical", value: 300 },
    { name: "Galeno", value: 300 },
    { name: "Particular", value: 200 },
  ];
  
  const COLORS = ['#1B4F8A', '#2E86C1', '#27AE60', '#F39C12'];

  const topTratamientos = [
    { nombre: "Limpieza y Profilaxis", cantidad: 145, ingresos: "$ 4.350.000" },
    { nombre: "Resinas / Arreglos", cantidad: 98, ingresos: "$ 3.430.000" },
    { nombre: "Endodoncias", cantidad: 32, ingresos: "$ 2.080.000" },
    { nombre: "Implantes", cantidad: 12, ingresos: "$ 5.400.000" },
  ];

  return (
    <div className="flex flex-col h-full gap-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-900 p-5 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm transition-colors shrink-0">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Métricas y Análisis Financiero</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Indicadores clave de rendimiento (KPIs) y reportes de la clínica.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 outline-none w-full sm:w-auto"
          >
            <option>Esta Semana</option>
            <option>Mes Actual</option>
            <option>Trimestre</option>
            <option>Año 2026</option>
          </select>
          <button className="flex items-center justify-center p-2 border border-slate-200 dark:border-slate-700 rounded-[8px] text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <Download size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-6 scrollbar-hide space-y-6">
        
        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 p-5 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-[#1B4F8A] dark:text-blue-400 rounded-[8px]">
                  <kpi.icon size={20} />
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-[6px] ${kpi.isPositive ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                  {kpi.trend}
                </span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{kpi.title}</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">{kpi.value}</h3>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Ingresos Chart */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm transition-colors lg:col-span-2">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-6">Evolución de Ingresos Brutos</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ingresosData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dx={-10} tickFormatter={(val) => `$${val/1000}k`} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(148, 163, 184, 0.1)' }}
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                    itemStyle={{ color: '#60a5fa' }}
                    formatter={(value: number) => [`$ ${value.toLocaleString()}`, "Ingresos"]}
                  />
                  <Bar dataKey="ingresos" fill="#1B4F8A" radius={[4, 4, 0, 0]} maxBarSize={50} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Obras Sociales Pie */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm transition-colors flex flex-col">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-2">Distribución por Cobertura</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Pacientes atendidos este mes según obra social o particular.</p>
            
            <div className="flex-1 min-h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={osData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {osData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                    itemStyle={{ color: '#cbd5e1' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px' }}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Top Tratamientos Table */}
        <div className="bg-white dark:bg-slate-900 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm transition-colors overflow-hidden">
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Tratamientos más rentables</h3>
            <button className="text-sm font-medium text-[#1B4F8A] dark:text-blue-400 hover:underline">Ver reporte completo</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 dark:bg-slate-900/50">
                <tr>
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Tratamiento</th>
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase text-center">Cantidad (Mes)</th>
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase text-right">Ingreso Generado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {topTratamientos.map((trat, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="px-6 py-4 font-medium text-sm text-slate-800 dark:text-slate-200">{trat.nombre}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 text-center">
                      <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">{trat.cantidad}</span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-sm text-green-600 dark:text-green-400 text-right">{trat.ingresos}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
