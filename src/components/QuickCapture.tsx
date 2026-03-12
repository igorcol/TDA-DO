/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useState, useTransition } from "react";
import { Plus, X, Calendar, ArrowRight } from "lucide-react";
// Importando a sua Server Action
import { createTask } from "@/lib/actions/tasks-actions"; 

export default function QuickCapture() {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [isPending, startTransition] = useTransition();

  // A função de Fricção Zero
  const handleCapture = (isTomorrow: boolean = false) => {
    if (!title.trim()) return;

    // 1. Salva o texto em memória
    const taskTitle = title;
    
    // 2. Limpa o input e fecha a gaveta IMEDIATAMENTE
    setTitle("");
    setIsOpen(false);

    // 3. Manda o Next.js fazer o trabalho pesado no servidor em background
    startTransition(() => {
      createTask(taskTitle, isTomorrow);
    });
  };

  // Se o cara der Enter, joga pro "Hoje" na velocidade da luz
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleCapture(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 md:bottom-12 md:right-12 w-14 h-14 text-white rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform duration-200 z-40 hover:opacity-90 cursor-pointer"
        style={{ backgroundColor: "var(--color-accent-orange)" }}
        aria-label="Nova Tarefa"
      >
        <Plus size={28} strokeWidth={2.5} />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/10 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className={`fixed z-50 bg-surface shadow-2xl transition-all duration-300 ease-out flex flex-col
          ${
            isOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-full opacity-0 pointer-events-none md:translate-y-10"
          }
          bottom-0 left-0 right-0 rounded-t-3xl p-6
          md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg md:rounded-2xl
        `}
      >
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm font-medium text-muted uppercase tracking-wider">
            Descarregar Insight
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="text-muted hover:text-foreground transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="O que está na sua mente?"
          autoFocus
          className="w-full text-2xl font-semibold text-foreground bg-transparent outline-none placeholder:text-border-light mb-4"
        />

        <div className="flex gap-3 mt-4">
          <button
            onClick={() => handleCapture(false)}
            disabled={!title.trim()}
            className="flex-1 py-3 px-4 rounded-xl font-medium text-white shadow-soft transition-transform active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
            style={{ backgroundColor: "var(--color-accent-orange)" }}
          >
            <ArrowRight size={18} />
            Hoje
          </button>
          
          <button
            onClick={() => handleCapture(true)}
            disabled={!title.trim()}
            className="flex-1 py-3 px-4 rounded-xl font-medium text-foreground bg-background border border-border-light transition-transform active:scale-95 flex items-center justify-center gap-2 hover:bg-border-light disabled:opacity-50"
          >
            <Calendar size={18} className="text-muted" />
            Amanhã
          </button>
        </div>
      </div>
    </>
  );
}