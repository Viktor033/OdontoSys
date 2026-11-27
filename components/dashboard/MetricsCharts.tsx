"use client";

import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from "recharts";

const dataWeek = [
  { day: "Lun", turnos: 12 },
  { day: "Mar", turnos: 15 },
  { day: "Mié", turnos: 8 },
  { day: "Jue", turnos: 14 },
  { day: "Vie", turnos: 10 },
  { day: "Sáb", turnos: 5 },
];

const dataTreatments = [
  { name: "Limpieza", value: 35 },
  { name: "Extracción", value: 15 },
  { name: "Endodoncia", value: 20 },
  { name: "Implante", value: 10 },
  { name: "Ortodoncia", value: 20 },
];
const COLORS = ["#1B4F8A", "#2E86C1", "#27AE60", "#F39C12", "#8E44AD"];

const dataRevenue = [
  { month: "Ene", val: 4000 },
  { month: "Feb", val: 4500 },
  { month: "Mar", val: 4200 },
  { month: "Abr", val: 5100 },
  { month: "May", val: 4800 },
  { month: "Jun", val: 5600 },
];

export default function MetricsCharts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
      {/* Chart 1: Turnos por día */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[240px]">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Turnos esta semana</h3>
        <div className="flex-1 w-full h-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dataWeek} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <RechartsTooltip cursor={{ fill: '#1e293b' }} contentStyle={{ backgroundColor: '#0f172a', color: '#f1f5f9', borderRadius: '8px', border: '1px solid #1e293b', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.3)', fontSize: '12px' }} />
              <Bar dataKey="turnos" fill="#2E86C1" radius={[4, 4, 0, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Treatments Donut */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[240px]">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-0">Distribución de tratamientos</h3>
        <div className="flex-1 w-full h-full min-h-0 relative flex items-center justify-center">
          <div className="w-full h-full max-h-[160px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataTreatments}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {dataTreatments.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', color: '#f1f5f9', borderRadius: '8px', border: '1px solid #1e293b', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.3)', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {/* Custom legend centered */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none mt-2">
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase font-medium">Total</span>
            <span className="text-xl font-bold text-slate-800 dark:text-slate-100 block leading-tight">100%</span>
          </div>
        </div>
      </div>

      {/* Chart 3: Revenue Line Chart */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-[12px] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[240px]">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Facturación (6 meses)</h3>
        <div className="flex-1 w-full h-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dataRevenue} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(value) => `$${value/1000}k`} />
              <RechartsTooltip 
                formatter={(value: number) => [`$${value}`, "Monto"]}
                contentStyle={{ backgroundColor: '#0f172a', color: '#f1f5f9', borderRadius: '8px', border: '1px solid #1e293b', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.3)', fontSize: '12px' }} 
              />
              <Line type="monotone" dataKey="val" stroke="#27AE60" strokeWidth={3} dot={{ r: 4, fill: '#27AE60', strokeWidth: 2, stroke: '#1e293b' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
