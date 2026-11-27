"use client";

import React, { useState } from "react";
import { Sparkles, Send, Bot, User, FileText } from "lucide-react";

export default function TabAsistenteIA() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hola Dr. Ricardo. Estoy analizando la ficha de María González (34 años, OSDE). Tiene una alergia registrada a la Penicilina. ¿En qué te puedo ayudar hoy?" }
  ]);
  const [input, setInput] = useState("");

  const suggestions = [
    "Sugerir plan de tratamiento",
    "Generar resumen de la ficha",
    "Revisar medicación vs tratamiento",
    "Traducir historial al inglés",
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { role: "user", text }]);
    setInput("");
    
    // Mock IA response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "assistant", text: "Procesando la solicitud basada en el contexto clínico de la paciente. Te sugiero usar amoxicilina con ácido clavulánico, pero debido a su alergia a la penicilina, la alternativa segura indicada es **Clindamicina 300mg** cada 8 horas por 7 días." }]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[12px] overflow-hidden">
      {/* Header */}
      <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-800 bg-blue-50/50 dark:bg-slate-800/60 flex items-center gap-3 shrink-0">
        <div className="p-2 bg-gradient-to-br from-[#1B4F8A] to-[#2E86C1] text-white rounded-[8px]">
          <Sparkles size={18} />
        </div>
        <div>
          <h2 className="text-sm font-bold text-[#1B4F8A] dark:text-slate-100">OdontoAI</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Contexto activo: María González (Historia Clínica #4582)</p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-slate-50/50 dark:bg-slate-950/40">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === "user" ? "bg-[#1B4F8A] text-white" : "bg-gradient-to-br from-[#1B4F8A] to-[#2E86C1] text-white"}`}>
              {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={`max-w-[80%] rounded-[12px] p-3 text-sm ${msg.role === "user" ? "bg-[#1B4F8A] text-white rounded-tr-none" : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-tl-none shadow-sm"}`}>
              {/* Basic markdown simulation */}
              <div dangerouslySetInnerHTML={{__html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}} />
            </div>
          </div>
        ))}
      </div>

      {/* Suggestions */}
      <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Sugerencias Rápidas</p>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {suggestions.map((s, i) => (
            <button 
              key={i} 
              onClick={() => handleSend(s)}
              className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded-full hover:bg-blue-50 dark:hover:bg-slate-700 hover:text-[#1B4F8A] dark:hover:text-slate-100 hover:border-blue-200 transition-colors whitespace-nowrap"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0">
        <div className="flex items-end gap-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[12px] p-2 focus-within:ring-1 focus-within:ring-[#2E86C1] focus-within:border-[#2E86C1] transition-all">
          <button className="p-2 text-slate-400 hover:text-[#2E86C1] transition-colors">
            <FileText size={20} />
          </button>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if(e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(input); } }}
            placeholder="Preguntale a OdontoAI sobre este paciente..."
            className="flex-1 max-h-32 min-h-[40px] bg-transparent text-slate-900 dark:text-slate-100 border-none focus:ring-0 resize-none text-sm py-2 px-1 outline-none"
            rows={1}
          />
          <button 
            onClick={() => handleSend(input)}
            className={`p-2 rounded-[8px] flex items-center justify-center transition-colors ${input.trim() ? "bg-[#1B4F8A] text-white hover:bg-blue-800" : "bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"}`}
            disabled={!input.trim()}
          >
            <Send size={18} className={input.trim() ? "translate-x-[-1px] translate-y-[1px]" : ""} />
          </button>
        </div>
      </div>
    </div>
  );
}
