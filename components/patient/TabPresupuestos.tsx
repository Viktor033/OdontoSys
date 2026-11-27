"use client";

import React, { useState } from "react";
import {
  Plus,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  X,
  BadgeDollarSign,
  CreditCard,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Receipt,
  ChevronDown,
  ChevronUp,
  Printer,
  Send,
} from "lucide-react";
import { PatientRecord } from "../odontogram/OdontogramPrintSheet";

export interface Installment {
  number: number;
  totalInstallments: number;
  dueDate: string;
  amount: number;
  status: "PAGADA" | "PENDIENTE" | "VENCIDA";
  paidDate?: string;
  receiptId?: string;
  method?: string;
  reference?: string;
}

export interface BudgetPlan {
  id: string;
  date: string;
  desc: string;
  totalAmount: number;
  downPayment: number;
  status: "ACTIVO" | "COMPLETADO" | "PENDIENTE";
  installments: Installment[];
}

export interface PaymentReceipt {
  id: string;
  date: string;
  budgetId: string;
  concept: string;
  amount: number;
  method: string;
  ref: string;
}

const INITIAL_BUDGETS: BudgetPlan[] = [
  {
    id: "P-2605",
    date: "15 Abr 2026",
    desc: "Implante de Titanio Pza 46 + Corona Zirconio",
    totalAmount: 360000,
    downPayment: 60000,
    status: "ACTIVO",
    installments: [
      { number: 0, totalInstallments: 3, dueDate: "15 Abr 2026", amount: 60000, status: "PAGADA", paidDate: "15 Abr 2026", receiptId: "R-1020", method: "Transferencia", reference: "TR-44582" },
      { number: 1, totalInstallments: 3, dueDate: "15 May 2026", amount: 100000, status: "PAGADA", paidDate: "15 May 2026", receiptId: "R-1041", method: "Efectivo", reference: "CAJA-0515" },
      { number: 2, totalInstallments: 3, dueDate: "15 Jun 2026", amount: 100000, status: "PENDIENTE" },
      { number: 3, totalInstallments: 3, dueDate: "15 Jul 2026", amount: 100000, status: "PENDIENTE" },
    ],
  },
  {
    id: "P-2601",
    date: "10 Mar 2026",
    desc: "Endodoncia Pza 36 + Reconstrucción",
    totalAmount: 120000,
    downPayment: 60000,
    status: "ACTIVO",
    installments: [
      { number: 0, totalInstallments: 2, dueDate: "10 Mar 2026", amount: 60000, status: "PAGADA", paidDate: "10 Mar 2026", receiptId: "R-1015", method: "Tarjeta Débito", reference: "VISA-123" },
      { number: 1, totalInstallments: 2, dueDate: "10 Abr 2026", amount: 30000, status: "PAGADA", paidDate: "12 Abr 2026", receiptId: "R-1019", method: "Transferencia", reference: "MP-88912" },
      { number: 2, totalInstallments: 2, dueDate: "10 May 2026", amount: 30000, status: "VENCIDA" },
    ],
  },
];

const INITIAL_PAYMENTS: PaymentReceipt[] = [
  { id: "R-1041", date: "15 May 2026", budgetId: "P-2605", concept: "Cuota 1/3 - Implante Pza 46", amount: 100000, method: "Efectivo", ref: "CAJA-0515" },
  { id: "R-1020", date: "15 Abr 2026", budgetId: "P-2605", concept: "Entrega Inicial - Implante Pza 46", amount: 60000, method: "Transferencia", ref: "TR-44582" },
  { id: "R-1019", date: "12 Abr 2026", budgetId: "P-2601", concept: "Cuota 1/2 - Endodoncia Pza 36", amount: 30000, method: "Transferencia", ref: "MP-88912" },
  { id: "R-1015", date: "10 Mar 2026", budgetId: "P-2601", concept: "Entrega Inicial - Endodoncia Pza 36", amount: 60000, method: "Tarjeta Débito", ref: "VISA-123" },
];

export default function TabPresupuestos({ patient }: { patient?: PatientRecord }) {
  const [budgets, setBudgets] = useState<BudgetPlan[]>(INITIAL_BUDGETS);
  const [payments, setPayments] = useState<PaymentReceipt[]>(INITIAL_PAYMENTS);
  const [expandedBudgetId, setExpandedBudgetId] = useState<string | null>("P-2605");

  // Modal states
  const [isNewBudgetOpen, setIsNewBudgetOpen] = useState(false);
  const [isNewPaymentOpen, setIsNewPaymentOpen] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<PaymentReceipt | null>(null);
  const [budgetToPrint, setBudgetToPrint] = useState<BudgetPlan | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handlePrintBudget = (budget: BudgetPlan, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setBudgetToPrint(budget);
    document.body.classList.add("printing-budget");
    setTimeout(() => {
      window.print();
      document.body.classList.remove("printing-budget");
    }, 100);
  };

  const handleWhatsAppBudget = (budget: BudgetPlan, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const patientName = patient?.name || "María González";
    const rawPhone = (patient?.phone || "1154328910").replace(/\D/g, "");
    const phoneDigits = rawPhone.startsWith("54") ? rawPhone : `549${rawPhone}`;

    const paidAmount = budget.installments
      .filter(i => i.status === "PAGADA")
      .reduce((s, i) => s + i.amount, 0);
    const pendingBalance = Math.max(0, budget.totalAmount - paidAmount);
    const pendingQuotas = budget.installments.filter(i => i.status !== "PAGADA");

    const quotasDetail = budget.installments
      .map(i => {
        const label = i.number === 0 ? "Entrega Inicial" : i.number < 0 ? "Entrega a Cuenta" : `Cuota ${i.number}/${i.totalInstallments}`;
        return `• ${label}: $ ${i.amount.toLocaleString("es-AR")} (${i.status === "PAGADA" ? "PAGADA" : `Vence ${i.dueDate}`})`;
      })
      .join("\n");

    const message =
      `Hola *${patientName}*, te enviamos del Consultorio Odontológico el detalle de tu presupuesto *${budget.id}*:\n\n` +
      `🦷 *Tratamiento:* ${budget.desc}\n` +
      `💰 *Total Presupuestado:* $ ${budget.totalAmount.toLocaleString("es-AR")}\n` +
      `✅ *Total Abonado:* $ ${paidAmount.toLocaleString("es-AR")}\n` +
      `📌 *Saldo Pendiente:* $ ${pendingBalance.toLocaleString("es-AR")} (${pendingQuotas.length} cuotas restantes)\n\n` +
      `*Cronograma de Pagos:*\n${quotasDetail}\n\n` +
      `Cualquier consulta estamos a tu disposición.`;

    const url = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // New Budget Form State
  const [budgetDesc, setBudgetDesc] = useState("");
  const [budgetTotal, setBudgetTotal] = useState("");
  const [budgetDownPayment, setBudgetDownPayment] = useState("0");
  const [budgetInstallmentsCount, setBudgetInstallmentsCount] = useState(3);
  const [budgetFirstMethod, setBudgetFirstMethod] = useState("Transferencia");
  const [budgetFirstRef, setBudgetFirstRef] = useState("");

  // New Payment Form State
  const [payBudgetId, setPayBudgetId] = useState<string>(INITIAL_BUDGETS[0].id);
  const [payMode, setPayMode] = useState<"cuota" | "libre">("cuota");
  const [recalcStrategy, setRecalcStrategy] = useState<"achicar_cuotas" | "cancelar_proximas">("achicar_cuotas");
  const [payInstallmentNumber, setPayInstallmentNumber] = useState<number>(2);
  const [payAmount, setPayAmount] = useState<string>("100000");
  const [payMethod, setPayMethod] = useState<string>("Transferencia");
  const [payRef, setPayRef] = useState<string>("");

  // Financial KPIs calculations
  const totalPresupuestado = budgets.reduce((sum, b) => sum + b.totalAmount, 0);
  const totalCobrado = payments.reduce((sum, p) => sum + p.amount, 0);
  const saldoPendiente = Math.max(0, totalPresupuestado - totalCobrado);

  // Next pending or overdue installment across all active budgets
  const pendingInstallments = budgets.flatMap(b =>
    b.installments
      .filter(i => i.status !== "PAGADA")
      .map(i => ({ budgetId: b.id, budgetDesc: b.desc, ...i }))
  );

  const openPaymentModalFor = (
    budgetId: string,
    installmentNum: number,
    amount: number,
    mode: "cuota" | "libre" = "cuota"
  ) => {
    setPayBudgetId(budgetId);
    setPayMode(mode);
    setPayInstallmentNumber(installmentNum);
    setPayAmount(String(amount));
    setPayRef("");
    setIsNewPaymentOpen(true);
  };

  const handleOpenDefaultPaymentModal = () => {
    if (pendingInstallments.length > 0) {
      const first = pendingInstallments[0];
      openPaymentModalFor(first.budgetId, first.number, first.amount);
    } else if (budgets.length > 0) {
      openPaymentModalFor(budgets[0].id, 1, 50000);
    } else {
      setIsNewPaymentOpen(true);
    }
  };

  const handleCreateBudget = (e: React.FormEvent) => {
    e.preventDefault();
    const total = Number(budgetTotal) || 0;
    const down = Math.min(total, Number(budgetDownPayment) || 0);
    const remaining = Math.max(0, total - down);
    const count = Math.max(1, Number(budgetInstallmentsCount) || 1);
    const quotaAmount = Math.round(remaining / count);

    const newBudgetId = `P-${Math.floor(2610 + Math.random() * 890)}`;
    const todayStr = new Date().toLocaleDateString("es-AR", { day: "2-digit", month: "short", year: "numeric" });

    const generatedInstallments: Installment[] = [];

    if (down > 0) {
      const receiptId = `R-${Math.floor(1050 + Math.random() * 900)}`;
      generatedInstallments.push({
        number: 0,
        totalInstallments: count,
        dueDate: todayStr,
        amount: down,
        status: "PAGADA",
        paidDate: todayStr,
        receiptId,
        method: budgetFirstMethod,
        reference: budgetFirstRef.trim() || "CAJA-INICIAL",
      });

      setPayments(prev => [
        {
          id: receiptId,
          date: todayStr,
          budgetId: newBudgetId,
          concept: `Entrega Inicial - ${budgetDesc.trim()}`,
          amount: down,
          method: budgetFirstMethod,
          ref: budgetFirstRef.trim() || "CAJA-INICIAL",
        },
        ...prev,
      ]);
    }

    for (let i = 1; i <= count; i++) {
      if (remaining === 0) break;
      const due = new Date();
      due.setMonth(due.getMonth() + i);
      const dueStr = due.toLocaleDateString("es-AR", { day: "2-digit", month: "short", year: "numeric" });

      generatedInstallments.push({
        number: i,
        totalInstallments: count,
        dueDate: dueStr,
        amount: i === count ? remaining - quotaAmount * (count - 1) : quotaAmount,
        status: "PENDIENTE",
      });
    }

    const newBudget: BudgetPlan = {
      id: newBudgetId,
      date: todayStr,
      desc: budgetDesc.trim(),
      totalAmount: total,
      downPayment: down,
      status: remaining === 0 ? "COMPLETADO" : "ACTIVO",
      installments: generatedInstallments,
    };

    setBudgets(prev => [newBudget, ...prev]);
    setExpandedBudgetId(newBudgetId);
    setIsNewBudgetOpen(false);
    setBudgetDesc("");
    setBudgetTotal("");
    setBudgetDownPayment("0");
    setBudgetFirstRef("");
    setSuccessToast("Plan de presupuesto y cronograma de cuotas creados correctamente.");
    setTimeout(() => setSuccessToast(null), 3500);
  };

  const handleRegisterPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = Number(payAmount) || 0;
    if (amountNum <= 0) return;

    const todayStr = new Date().toLocaleDateString("es-AR", { day: "2-digit", month: "short", year: "numeric" });
    const newReceiptId = `R-${Math.floor(1050 + Math.random() * 900)}`;
    const referenceCode = payRef.trim() || `OP-${Math.floor(10000 + Math.random() * 89999)}`;

    const targetBudget = budgets.find(b => b.id === payBudgetId);
    const totalQuotas = targetBudget?.installments.find(i => i.number > 0)?.totalInstallments || 1;

    let conceptLabel = "";
    if (payMode === "libre") {
      conceptLabel = `Adelanto / Entrega a Cuenta - ${targetBudget?.desc || payBudgetId}`;
    } else {
      conceptLabel =
        payInstallmentNumber === 0
          ? `Entrega Inicial - ${targetBudget?.desc || payBudgetId}`
          : `Cuota ${payInstallmentNumber}/${totalQuotas} - ${targetBudget?.desc || payBudgetId}`;
    }

    setBudgets(prev =>
      prev.map(b => {
        if (b.id !== payBudgetId) return b;

        const unpaidList = b.installments.filter(i => i.status !== "PAGADA");
        const totalUnpaidBefore = unpaidList.reduce((s, i) => s + i.amount, 0);
        const effectivePay = Math.min(amountNum, totalUnpaidBefore);
        const newRemainingBalance = Math.max(0, totalUnpaidBefore - effectivePay);

        // Si elige "Adelanto Libre + Recalcular valor de cuotas restantes"
        if (payMode === "libre" && recalcStrategy === "achicar_cuotas" && unpaidList.length > 0) {
          // Si paga todo el saldo de una vez, marcamos todas como pagadas
          if (newRemainingBalance === 0) {
            return {
              ...b,
              status: "COMPLETADO",
              installments: b.installments.map(inst =>
                inst.status === "PAGADA"
                  ? inst
                  : {
                      ...inst,
                      status: "PAGADA" as const,
                      paidDate: todayStr,
                      receiptId: newReceiptId,
                      method: payMethod,
                      reference: referenceCode,
                    }
              ),
            };
          }

          // Insertamos un registro del adelanto pagado hoy y recalculamos el monto de las cuotas pendientes
          const perQuota = Math.round(newRemainingBalance / unpaidList.length);
          let unpaidIdx = 0;

          const updatedInstallments = b.installments.map(inst => {
            if (inst.status === "PAGADA") return inst;
            unpaidIdx++;
            const isLast = unpaidIdx === unpaidList.length;
            const adjustedAmount = isLast
              ? newRemainingBalance - perQuota * (unpaidList.length - 1)
              : perQuota;
            return {
              ...inst,
              amount: adjustedAmount,
            };
          });

          // Agregamos el movimiento de entrega extra como cuota pagada en el cronograma
          const extraEntry: Installment = {
            number: -Date.now(),
            totalInstallments: totalQuotas,
            dueDate: todayStr,
            amount: effectivePay,
            status: "PAGADA",
            paidDate: todayStr,
            receiptId: newReceiptId,
            method: payMethod,
            reference: referenceCode,
          };

          return {
            ...b,
            status: "ACTIVO",
            installments: [...updatedInstallments, extraEntry],
          };
        }

        // Modo "Cancelar próximas cuotas en cascada" (o pago de una cuota específica con monto mayor/menor)
        let pool = effectivePay;
        const orderedInstallments = [...b.installments];

        // Primero aplicamos a la cuota seleccionada si está en modo "cuota"
        const updatedInstallments = orderedInstallments.map(inst => {
          if (inst.status === "PAGADA") return inst;
          if (payMode === "cuota" && inst.number !== payInstallmentNumber) return inst;

          if (pool >= inst.amount) {
            pool -= inst.amount;
            return {
              ...inst,
              status: "PAGADA" as const,
              paidDate: todayStr,
              receiptId: newReceiptId,
              method: payMethod,
              reference: referenceCode,
            };
          } else if (pool > 0) {
            // Pago parcial sobre esta cuota: reduce el saldo pendiente de esa cuota
            const remainingOnQuota = inst.amount - pool;
            pool = 0;
            return {
              ...inst,
              amount: remainingOnQuota,
            };
          }
          return inst;
        });

        // Si sobró plata (porque entregó de más o está en modo cascada), descuenta de las siguientes cuotas pendientes
        const cascadedInstallments = updatedInstallments.map(inst => {
          if (inst.status === "PAGADA" || pool <= 0) return inst;
          if (pool >= inst.amount) {
            pool -= inst.amount;
            return {
              ...inst,
              status: "PAGADA" as const,
              paidDate: todayStr,
              receiptId: newReceiptId,
              method: payMethod,
              reference: referenceCode,
            };
          } else {
            const remainingOnQuota = inst.amount - pool;
            pool = 0;
            return {
              ...inst,
              amount: remainingOnQuota,
            };
          }
        });

        const allPaid = cascadedInstallments.every(i => i.status === "PAGADA");
        return {
          ...b,
          status: allPaid ? "COMPLETADO" : "ACTIVO",
          installments: cascadedInstallments,
        };
      })
    );

    // Add to payments ledger (this feeds Monthly Real Billing)
    const newReceipt: PaymentReceipt = {
      id: newReceiptId,
      date: todayStr,
      budgetId: payBudgetId,
      concept: conceptLabel,
      amount: amountNum,
      method: payMethod,
      ref: referenceCode,
    };

    setPayments(prev => [newReceipt, ...prev]);
    setIsNewPaymentOpen(false);
    setSuccessToast(
      payMode === "libre"
        ? `Adelanto de $ ${amountNum.toLocaleString("es-AR")} registrado (${newReceiptId}) y cuotas recalculadas.`
        : `Pago registrado (${newReceiptId}). Sumado a la facturación mensual.`
    );
    setTimeout(() => setSuccessToast(null), 4000);
  };

  const getInstallmentBadge = (status: Installment["status"]) => {
    switch (status) {
      case "PAGADA":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
            <CheckCircle size={11} /> PAGADA
          </span>
        );
      case "PENDIENTE":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
            <Clock size={11} /> PENDIENTE
          </span>
        );
      case "VENCIDA":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
            <AlertCircle size={11} /> VENCIDA
          </span>
        );
    }
  };

  return (
    <div className="flex flex-col gap-5 h-full">
      {/* Toast Notification */}
      {successToast && (
        <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 px-4 py-3 rounded-[10px] flex items-center justify-between text-sm font-medium animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-[#27AE60] shrink-0" />
            <span>{successToast}</span>
          </div>
          <button onClick={() => setSuccessToast(null)} className="text-green-700 dark:text-green-400 hover:opacity-75">
            <X size={16} />
          </button>
        </div>
      )}

      {/* Resumen Financiero Contable */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[12px] p-4 flex flex-col justify-center">
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase">Total Presupuestado</span>
          <span className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-0.5">
            $ {totalPresupuestado.toLocaleString("es-AR")}
          </span>
          <span className="text-[11px] text-slate-400 mt-0.5">{budgets.length} planes de tratamiento</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-green-200 dark:border-green-900/50 shadow-sm rounded-[12px] p-4 flex flex-col justify-center">
          <span className="text-[11px] font-semibold text-[#27AE60] uppercase">Cobrado Real (Facturado)</span>
          <span className="text-xl font-bold text-[#27AE60] mt-0.5">
            $ {totalCobrado.toLocaleString("es-AR")}
          </span>
          <span className="text-[11px] text-slate-400 mt-0.5">{payments.length} recibos con comprobante</span>
        </div>

        <div className="bg-red-50/70 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 shadow-sm rounded-[12px] p-4 flex flex-col justify-center">
          <span className="text-[11px] font-semibold text-red-500 uppercase">Saldo en Cuotas a Cobrar</span>
          <span className="text-xl font-bold text-[#E74C3C] mt-0.5">
            $ {saldoPendiente.toLocaleString("es-AR")}
          </span>
          <span className="text-[11px] text-red-500/80 mt-0.5">
            {pendingInstallments.length} cuotas pendientes
          </span>
        </div>

        <div className="bg-blue-50/70 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 shadow-sm rounded-[12px] p-4 flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-semibold text-[#1B4F8A] dark:text-blue-400 uppercase">Próxima Cuota a Cobrar</span>
            {pendingInstallments.length > 0 ? (
              <>
                <div className="text-base font-bold text-slate-800 dark:text-slate-100 mt-0.5">
                  Cuota {pendingInstallments[0].number}/{pendingInstallments[0].totalInstallments} • $ {pendingInstallments[0].amount.toLocaleString("es-AR")}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Vence: <strong>{pendingInstallments[0].dueDate}</strong> ({pendingInstallments[0].status})
                </div>
              </>
            ) : (
              <div className="text-sm font-semibold text-[#27AE60] mt-1">Al día — Sin cuotas pendientes</div>
            )}
          </div>
          {pendingInstallments.length > 0 && (
            <button
              onClick={() =>
                openPaymentModalFor(
                  pendingInstallments[0].budgetId,
                  pendingInstallments[0].number,
                  pendingInstallments[0].amount
                )
              }
              className="mt-2 w-full py-1.5 px-3 bg-[#27AE60] hover:bg-green-600 text-white text-xs font-semibold rounded-[8px] transition-colors cursor-pointer"
            >
              Cobrar esta Cuota Ahora
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        {/* Columna Izquierda: Planes de Presupuesto y Cronograma de Cuotas */}
        <div className="w-full lg:w-[55%] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[12px] overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50 shrink-0">
            <div>
              <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Planes de Tratamiento y Cuotas</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Hacé clic en un presupuesto para ver o cobrar sus cuotas</p>
            </div>
            <button
              onClick={() => setIsNewBudgetOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#1B4F8A] text-white text-xs font-semibold rounded-[8px] hover:bg-blue-800 transition-colors cursor-pointer shadow-sm"
            >
              <Plus size={15} /> Nuevo Presupuesto
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {budgets.map((b) => {
              const paidInstallments = b.installments.filter(i => i.status === "PAGADA");
              const paidAmount = paidInstallments.reduce((s, i) => s + i.amount, 0);
              const progressPct = b.totalAmount > 0 ? Math.min(100, Math.round((paidAmount / b.totalAmount) * 100)) : 100;
              const isExpanded = expandedBudgetId === b.id;

              return (
                <div
                  key={b.id}
                  className="border border-slate-200 dark:border-slate-800 rounded-[10px] overflow-hidden transition-all bg-white dark:bg-slate-900"
                >
                  {/* Cabecera del Presupuesto */}
                  <div
                    onClick={() => setExpandedBudgetId(isExpanded ? null : b.id)}
                    className="p-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
                  >
                    <div className="flex justify-between items-start gap-2 mb-1.5">
                      <div>
                        <span className="text-xs font-bold text-[#1B4F8A] dark:text-blue-400">{b.id}</span>
                        <span className="text-xs text-slate-400 ml-2">Emitido: {b.date}</span>
                        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mt-0.5">{b.desc}</h3>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap justify-end">
                        <button
                          type="button"
                          onClick={(e) => handleWhatsAppBudget(b, e)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] text-[11px] font-semibold bg-green-50 dark:bg-green-900/30 text-[#27AE60] border border-green-200 dark:border-green-800 hover:bg-green-100 transition-colors cursor-pointer"
                          title="Enviar presupuesto y plan de cuotas por WhatsApp"
                        >
                          <Send size={12} /> WhatsApp
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handlePrintBudget(b, e)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
                          title="Imprimir presupuesto y cronograma en Blanco y Negro"
                        >
                          <Printer size={12} /> Imprimir
                        </button>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                            b.status === "COMPLETADO"
                              ? "bg-green-50 text-[#27AE60] border-green-200 dark:bg-green-900/30 dark:border-green-800"
                              : "bg-blue-50 text-[#2E86C1] border-blue-200 dark:bg-blue-900/30 dark:border-blue-800"
                          }`}
                        >
                          {b.status === "COMPLETADO" ? "SALDADO" : "EN CUOTAS"}
                        </span>
                        {isExpanded ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
                      </div>
                    </div>

                    {/* Barra de progreso de pago */}
                    <div className="mt-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500 dark:text-slate-400">
                          Abonado: <strong className="text-[#27AE60]">$ {paidAmount.toLocaleString("es-AR")}</strong> de{" "}
                          <strong>$ {b.totalAmount.toLocaleString("es-AR")}</strong>
                        </span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">{progressPct}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#27AE60] transition-all duration-300"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Cronograma de Cuotas Desplegable */}
                  {isExpanded && (
                    <div className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                          Cronograma de Cuotas
                        </span>
                        {b.status !== "COMPLETADO" && (
                          <button
                            onClick={() => {
                              const nextUnpaid = b.installments.find(i => i.status !== "PAGADA");
                              openPaymentModalFor(
                                b.id,
                                nextUnpaid ? nextUnpaid.number : 1,
                                50000,
                                "libre"
                              );
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] text-[11px] font-semibold bg-blue-50 dark:bg-blue-900/30 text-[#1B4F8A] dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 transition-colors cursor-pointer"
                          >
                            <Plus size={12} /> Adelantar Pago / Entrega Extra
                          </button>
                        )}
                      </div>
                      <div className="space-y-1.5">
                        {b.installments.map((inst) => (
                          <div
                            key={inst.number}
                            className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-[8px] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="font-bold text-slate-800 dark:text-slate-200 w-28">
                                {inst.number === 0
                                  ? "Entrega Inicial"
                                  : inst.number < 0
                                  ? "Entrega a Cuenta"
                                  : `Cuota ${inst.number}/${inst.totalInstallments}`}
                              </span>
                              <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                <Calendar size={12} /> {inst.number < 0 ? `Pagado: ${inst.dueDate}` : `Vence: ${inst.dueDate}`}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <span className="font-bold text-slate-800 dark:text-slate-100">
                                $ {inst.amount.toLocaleString("es-AR")}
                              </span>
                              {getInstallmentBadge(inst.status)}
                              {inst.status !== "PAGADA" ? (
                                <button
                                  onClick={() => openPaymentModalFor(b.id, inst.number, inst.amount, "cuota")}
                                  className="px-2.5 py-1 bg-[#27AE60] hover:bg-green-600 text-white font-semibold rounded-[6px] text-[11px] transition-colors cursor-pointer"
                                >
                                  Cobrar
                                </button>
                              ) : (
                                <span className="text-[10px] text-slate-400 font-medium">
                                  Recibo {inst.receiptId}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Columna Derecha: Libro de Cobros y Comprobantes (Facturación Real) */}
        <div className="w-full lg:w-[45%] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[12px] overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50 shrink-0">
            <div>
              <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Pagos y Comprobantes</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Impactan directamente en la facturación mensual</p>
            </div>
            <button
              onClick={handleOpenDefaultPaymentModal}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#27AE60] text-white text-xs font-semibold rounded-[8px] hover:bg-green-600 transition-colors cursor-pointer shadow-sm"
            >
              <Plus size={15} /> Registrar Pago
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/70 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-wider">
                  <th className="px-4 py-2.5 font-semibold border-b border-slate-100 dark:border-slate-800">Recibo / Fecha</th>
                  <th className="px-4 py-2.5 font-semibold border-b border-slate-100 dark:border-slate-800">Concepto / Medio</th>
                  <th className="px-4 py-2.5 font-semibold border-b border-slate-100 dark:border-slate-800">Monto</th>
                  <th className="px-4 py-2.5 font-semibold border-b border-slate-100 dark:border-slate-800 text-right">Detalle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {payments.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="px-4 py-3 text-xs">
                      <div className="font-bold text-[#1B4F8A] dark:text-blue-400">{p.id}</div>
                      <div className="text-slate-400 text-[11px]">{p.date}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-700 dark:text-slate-200">
                      <div className="font-semibold">{p.concept}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {p.method} • Comp: <strong className="text-slate-600 dark:text-slate-300">{p.ref}</strong>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm font-bold text-[#27AE60] whitespace-nowrap">
                      $ {p.amount.toLocaleString("es-AR")}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => setSelectedReceipt(p)}
                        className="p-1.5 text-slate-400 hover:text-[#1B4F8A] dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-[6px] transition-colors inline-block cursor-pointer"
                        title="Ver Comprobante de Pago"
                      >
                        <FileText size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* MODAL 1: NUEVO PRESUPUESTO CON PLAN DE CUOTAS */}
      {isNewBudgetOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setIsNewBudgetOpen(false)}
          />
          <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[16px] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-800/50">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <div className="p-1.5 bg-[#1B4F8A] text-white rounded-[8px]">
                  <BadgeDollarSign size={18} />
                </div>
                Nuevo Presupuesto y Plan de Cuotas
              </h3>
              <button onClick={() => setIsNewBudgetOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateBudget} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                  Tratamiento / Descripción <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={budgetDesc}
                  onChange={(e) => setBudgetDesc(e.target.value)}
                  placeholder="Ej. Ortodoncia Metálica Completa, Implante Pza 24..."
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-[#2E86C1]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                    Importe Total ($) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={budgetTotal}
                    onChange={(e) => setBudgetTotal(e.target.value)}
                    placeholder="Ej. 300000"
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-[#2E86C1]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                    Entrega Inicial / Seña ($)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={budgetDownPayment}
                    onChange={(e) => setBudgetDownPayment(e.target.value)}
                    placeholder="0"
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-[#2E86C1]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                    Cantidad de Cuotas Mensuales
                  </label>
                  <select
                    value={budgetInstallmentsCount}
                    onChange={(e) => setBudgetInstallmentsCount(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  >
                    <option value={1}>1 pago (Contado / Saldo en 1 cuota)</option>
                    <option value={2}>2 cuotas mensuales</option>
                    <option value={3}>3 cuotas mensuales</option>
                    <option value={4}>4 cuotas mensuales</option>
                    <option value={6}>6 cuotas mensuales</option>
                    <option value={12}>12 cuotas mensuales</option>
                  </select>
                </div>

                {Number(budgetDownPayment) > 0 && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                      Medio de Pago Seña
                    </label>
                    <select
                      value={budgetFirstMethod}
                      onChange={(e) => setBudgetFirstMethod(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                    >
                      <option>Transferencia</option>
                      <option>Efectivo</option>
                      <option>Tarjeta Débito</option>
                      <option>Tarjeta Crédito</option>
                      <option>MercadoPago</option>
                    </select>
                  </div>
                )}
              </div>

              {Number(budgetDownPayment) > 0 && (
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                    N° de Comprobante de la Entrega Inicial
                  </label>
                  <input
                    type="text"
                    value={budgetFirstRef}
                    onChange={(e) => setBudgetFirstRef(e.target.value)}
                    placeholder="Ej. TR-98231 o Cupón Tarjeta"
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  />
                </div>
              )}

              {/* Simulación en vivo del Plan */}
              {Number(budgetTotal) > 0 && (
                <div className="bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-[10px] p-3 text-xs space-y-1">
                  <div className="font-bold text-[#1B4F8A] dark:text-blue-300">Resumen del Plan Financiado:</div>
                  <div className="text-slate-700 dark:text-slate-300">
                    • Entrega hoy (impacta en facturación de este mes):{" "}
                    <strong>$ {(Number(budgetDownPayment) || 0).toLocaleString("es-AR")}</strong>
                  </div>
                  <div className="text-slate-700 dark:text-slate-300">
                    • Saldo financiado:{" "}
                    <strong>
                      {budgetInstallmentsCount} cuotas de ${" "}
                      {Math.round(
                        Math.max(0, (Number(budgetTotal) || 0) - (Number(budgetDownPayment) || 0)) /
                          budgetInstallmentsCount
                      ).toLocaleString("es-AR")}
                    </strong>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewBudgetOpen(false)}
                  className="px-4 py-2 rounded-[8px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-[8px] text-sm font-semibold text-white bg-[#1B4F8A] hover:bg-blue-800 cursor-pointer"
                >
                  Crear Plan de Cuotas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: REGISTRAR PAGO DE CUOTA O ADELANTO LIBRE CON COMPROBANTE */}
      {isNewPaymentOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setIsNewPaymentOpen(false)}
          />
          <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[16px] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-800/50">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <div className="p-1.5 bg-[#27AE60] text-white rounded-[8px]">
                  <CreditCard size={18} />
                </div>
                Registrar Cobro / Adelanto de Paciente
              </h3>
              <button onClick={() => setIsNewPaymentOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleRegisterPayment} className="p-6 space-y-4">
              {/* Selector de modalidad: Cuota fija vs Adelanto / Entrega Libre */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-[10px]">
                <button
                  type="button"
                  onClick={() => setPayMode("cuota")}
                  className={`py-2 px-3 rounded-[8px] text-xs font-bold transition-all cursor-pointer ${
                    payMode === "cuota"
                      ? "bg-white dark:bg-slate-900 text-[#1B4F8A] dark:text-blue-400 shadow-xs"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800"
                  }`}
                >
                  Cobrar Cuota del Plan
                </button>
                <button
                  type="button"
                  onClick={() => setPayMode("libre")}
                  className={`py-2 px-3 rounded-[8px] text-xs font-bold transition-all cursor-pointer ${
                    payMode === "libre"
                      ? "bg-white dark:bg-slate-900 text-[#27AE60] shadow-xs"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800"
                  }`}
                >
                  Adelanto / Entrega Libre
                </button>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                  Presupuesto a Imputar
                </label>
                <select
                  value={payBudgetId}
                  onChange={(e) => {
                    const bId = e.target.value;
                    setPayBudgetId(bId);
                    const b = budgets.find(x => x.id === bId);
                    const nextInst = b?.installments.find(i => i.status !== "PAGADA");
                    if (nextInst) {
                      setPayInstallmentNumber(nextInst.number);
                      setPayAmount(String(nextInst.amount));
                    }
                  }}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                >
                  {budgets.map((b) => {
                    const rem = b.installments
                      .filter(i => i.status !== "PAGADA")
                      .reduce((s, i) => s + i.amount, 0);
                    return (
                      <option key={b.id} value={b.id}>
                        {b.id} — {b.desc} (Saldo: $ {rem.toLocaleString("es-AR")})
                      </option>
                    );
                  })}
                </select>
              </div>

              {payMode === "cuota" ? (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                      Cuota a Cancelar
                    </label>
                    <select
                      value={payInstallmentNumber}
                      onChange={(e) => {
                        const num = Number(e.target.value);
                        setPayInstallmentNumber(num);
                        const b = budgets.find(x => x.id === payBudgetId);
                        const inst = b?.installments.find(i => i.number === num);
                        if (inst) setPayAmount(String(inst.amount));
                      }}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                    >
                      {budgets
                        .find(b => b.id === payBudgetId)
                        ?.installments.filter(i => i.number >= 0)
                        .map((inst) => (
                          <option key={inst.number} value={inst.number}>
                            {inst.number === 0 ? "Entrega Inicial" : `Cuota ${inst.number}/${inst.totalInstallments}`} ($ {inst.amount.toLocaleString("es-AR")} - {inst.status})
                          </option>
                        ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                      Monto que Entrega ($) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={payAmount}
                      onChange={(e) => setPayAmount(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-bold outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                      Monto del Adelanto / Entrega Libre ($) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={payAmount}
                      onChange={(e) => setPayAmount(e.target.value)}
                      placeholder="Ingrese cuánto dinero entrega el paciente hoy..."
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-bold outline-none focus:border-[#27AE60]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                      ¿Cómo aplicar este adelanto a las cuotas pendientes?
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      <label
                        className={`flex items-start gap-2.5 p-2.5 rounded-[8px] border text-xs cursor-pointer transition-colors ${
                          recalcStrategy === "achicar_cuotas"
                            ? "border-[#2E86C1] bg-blue-50/50 dark:bg-blue-900/20 text-slate-800 dark:text-slate-100"
                            : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        <input
                          type="radio"
                          name="recalcStrategy"
                          checked={recalcStrategy === "achicar_cuotas"}
                          onChange={() => setRecalcStrategy("achicar_cuotas")}
                          className="mt-0.5"
                        />
                        <div>
                          <span className="font-bold block">Recalcular y achicar el valor de todas las cuotas restantes</span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            Mantiene la misma cantidad de cuotas pero reduce el importe mensual de cada una.
                          </span>
                        </div>
                      </label>

                      <label
                        className={`flex items-start gap-2.5 p-2.5 rounded-[8px] border text-xs cursor-pointer transition-colors ${
                          recalcStrategy === "cancelar_proximas"
                            ? "border-[#2E86C1] bg-blue-50/50 dark:bg-blue-900/20 text-slate-800 dark:text-slate-100"
                            : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        <input
                          type="radio"
                          name="recalcStrategy"
                          checked={recalcStrategy === "cancelar_proximas"}
                          onChange={() => setRecalcStrategy("cancelar_proximas")}
                          className="mt-0.5"
                        />
                        <div>
                          <span className="font-bold block">Cancelar próximas cuotas en cascada</span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            Cubre la próxima cuota (y si sobra dinero, descuenta o cancela la siguiente).
                          </span>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Vista previa en vivo del impacto en el saldo */}
              {(() => {
                const target = budgets.find(b => b.id === payBudgetId);
                const unpaid = target?.installments.filter(i => i.status !== "PAGADA") || [];
                const currentBalance = unpaid.reduce((s, i) => s + i.amount, 0);
                const payVal = Number(payAmount) || 0;
                const newBal = Math.max(0, currentBalance - payVal);
                if (!target || payVal <= 0) return null;

                return (
                  <div className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-[10px] p-3 text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Saldo pendiente actual:</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200">$ {currentBalance.toLocaleString("es-AR")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Entrega hoy:</span>
                      <span className="font-bold text-[#27AE60]">- $ {payVal.toLocaleString("es-AR")}</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-200 dark:border-slate-700 pt-1">
                      <span className="font-bold text-slate-700 dark:text-slate-200">Nuevo saldo restante:</span>
                      <span className="font-bold text-[#1B4F8A] dark:text-blue-400">$ {newBal.toLocaleString("es-AR")}</span>
                    </div>
                    {payMode === "libre" && recalcStrategy === "achicar_cuotas" && unpaid.length > 0 && newBal > 0 && (
                      <div className="text-[11px] text-[#2E86C1] dark:text-blue-300 pt-0.5 font-medium">
                        → Las {unpaid.length} cuotas pendientes pasarán a ser de aprox. ${" "}
                        {Math.round(newBal / unpaid.length).toLocaleString("es-AR")} c/u.
                      </div>
                    )}
                  </div>
                );
              })()}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                    Medio de Pago <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={payMethod}
                    onChange={(e) => setPayMethod(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none"
                  >
                    <option>Transferencia</option>
                    <option>Efectivo</option>
                    <option>Tarjeta Débito</option>
                    <option>Tarjeta Crédito</option>
                    <option>MercadoPago</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">
                    N° Comprobante / Ref <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={payRef}
                    onChange={(e) => setPayRef(e.target.value)}
                    placeholder="Ej. TR-44910 o CAJA"
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-[8px] bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-[#27AE60]"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewPaymentOpen(false)}
                  className="px-4 py-2 rounded-[8px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-[8px] text-sm font-semibold text-white bg-[#27AE60] hover:bg-green-600 cursor-pointer shadow-sm"
                >
                  Confirmar Cobro y Emitir Recibo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: DETALLE DE RECIBO / COMPROBANTE */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setSelectedReceipt(null)}
          />
          <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[16px] shadow-2xl w-full max-w-sm p-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Receipt size={20} className="text-[#27AE60]" />
                <div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                    Recibo Oficial {selectedReceipt.id}
                  </h3>
                  <p className="text-xs text-slate-400">Comprobante de Facturación Mensual</p>
                </div>
              </div>
              <button onClick={() => setSelectedReceipt(null)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Paciente:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{patient?.name || "María González"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Fecha de Cobro:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{selectedReceipt.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Presupuesto:</span>
                <span className="font-bold text-[#1B4F8A] dark:text-blue-400">{selectedReceipt.budgetId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Concepto:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200 text-right max-w-[200px]">{selectedReceipt.concept}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Medio de Pago:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{selectedReceipt.method}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">N° Operación / Ref:</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{selectedReceipt.ref}</span>
              </div>
              <div className="border-t border-slate-200 dark:border-slate-800 pt-3 mt-3 flex justify-between items-center">
                <span className="font-bold text-slate-700 dark:text-slate-300">Importe Percibido:</span>
                <span className="text-lg font-bold text-[#27AE60]">$ {selectedReceipt.amount.toLocaleString("es-AR")}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedReceipt(null)}
              className="mt-6 w-full py-2 bg-[#1B4F8A] hover:bg-blue-800 text-white text-sm font-semibold rounded-[8px] transition-colors cursor-pointer"
            >
              Cerrar Comprobante
            </button>
          </div>
        </div>
      )}

      {/* HOJA DE IMPRESIÓN EN BLANCO Y NEGRO DEL PRESUPUESTO Y PLAN DE CUOTAS */}
      {budgetToPrint && (
        <div id="budget-print-sheet" className="hidden print:block bg-white text-black p-6 font-sans text-xs leading-snug">
          <div className="border-b-2 border-black pb-3 mb-4 flex justify-between items-start">
            <div>
              <h1 className="text-lg font-bold uppercase tracking-wide text-black">
                Presupuesto Odontológico y Plan de Pagos
              </h1>
              <p className="text-[11px] text-black mt-0.5">
                Consultorio Odontológico — Comprobante de Presupuesto #{budgetToPrint.id}
              </p>
            </div>
            <div className="text-right text-[11px]">
              <p><strong>Fecha de Emisión:</strong> {budgetToPrint.date}</p>
              <p><strong>Estado del Plan:</strong> {budgetToPrint.status === "COMPLETADO" ? "SALDADO" : "FINANCIADO EN CUOTAS"}</p>
            </div>
          </div>

          {/* Datos del Paciente */}
          <div className="border border-black p-3 mb-4 grid grid-cols-3 gap-y-1.5 gap-x-4 text-[11px]">
            <div><strong>Paciente:</strong> {patient?.name || "María González"}</div>
            <div><strong>DNI:</strong> {patient?.dni || "28.456.123"}</div>
            <div><strong>Teléfono:</strong> {patient?.phone || "11 5432-8910"}</div>
            <div><strong>Cobertura:</strong> {patient?.insurance || "OSDE 310"}</div>
            <div><strong>N° Afiliado:</strong> {patient?.affiliateNumber || "61-28456123-01"}</div>
            <div><strong>Profesional:</strong> Dr. Ricardo Pérez</div>
          </div>

          {/* Detalle del Tratamiento y Resumen Financiero */}
          <div className="border border-black p-3 mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
              Detalle del Tratamiento Presupuestado
            </h2>
            <p className="text-sm font-bold mb-3">{budgetToPrint.desc}</p>

            {(() => {
              const paid = budgetToPrint.installments
                .filter(i => i.status === "PAGADA")
                .reduce((s, i) => s + i.amount, 0);
              const pending = Math.max(0, budgetToPrint.totalAmount - paid);
              return (
                <div className="grid grid-cols-3 border-t border-black pt-2 text-[11px]">
                  <div><strong>Importe Total:</strong> $ {budgetToPrint.totalAmount.toLocaleString("es-AR")}</div>
                  <div><strong>Total Abonado a la Fecha:</strong> $ {paid.toLocaleString("es-AR")}</div>
                  <div><strong>Saldo Pendiente:</strong> $ {pending.toLocaleString("es-AR")}</div>
                </div>
              );
            })()}
          </div>

          {/* Tabla de Cronograma de Cuotas */}
          <div className="border border-black p-3 mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
              Cronograma de Cuotas y Comprobantes de Pago
            </h2>
            <table className="w-full border-collapse text-[11px]">
              <thead>
                <tr className="border-b border-black text-left">
                  <th className="py-1 pr-2">Cuota / Concepto</th>
                  <th className="py-1 px-2">Vencimiento</th>
                  <th className="py-1 px-2">Importe</th>
                  <th className="py-1 px-2">Estado</th>
                  <th className="py-1 pl-2">Recibo / Comprobante</th>
                </tr>
              </thead>
              <tbody>
                {budgetToPrint.installments.map((inst, idx) => (
                  <tr key={idx} className="border-b border-black/30">
                    <td className="py-1.5 pr-2 font-bold">
                      {inst.number === 0
                        ? "Entrega Inicial"
                        : inst.number < 0
                        ? "Adelanto / Entrega a Cuenta"
                        : `Cuota ${inst.number}/${inst.totalInstallments}`}
                    </td>
                    <td className="py-1.5 px-2">{inst.dueDate}</td>
                    <td className="py-1.5 px-2 font-semibold">$ {inst.amount.toLocaleString("es-AR")}</td>
                    <td className="py-1.5 px-2 font-bold">{inst.status}</td>
                    <td className="py-1.5 pl-2">
                      {inst.status === "PAGADA"
                        ? `${inst.receiptId || "Recibo"} • ${inst.method || ""} (${inst.reference || ""})`
                        : "Pendiente de cobro"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Firmas */}
          <div className="grid grid-cols-2 gap-12 pt-8 mt-6 text-center text-[11px]">
            <div className="border-t border-black pt-1.5 mx-8">
              Firma y Sello del Profesional Odontólogo
            </div>
            <div className="border-t border-black pt-1.5 mx-8">
              Conformidad del Presupuesto — Firma y Aclaración del Paciente
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
