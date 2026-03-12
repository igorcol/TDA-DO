"use function"; // Corrigindo: "use client"
"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, CalendarClock } from "lucide-react";
import TaskCard from "./TaskCard";

// Tipagem básica para o que vamos receber do banco
interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
}

export default function TomorrowSection({ tasks }: { tasks: Task[] }) {
  // A Mágica aqui: Inicializa como TRUE para o Radar já vir escaneando o amanhã
  const [isOpen, setIsOpen] = useState(true);

  // Fricção Zero: Se não tem nada para amanhã, a aba nem existe para não te distrair.
  if (tasks.length === 0) return null;

  return (
    <div className="mt-8 border-t border-border-light pt-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-muted hover:text-foreground transition-colors text-sm font-bold uppercase tracking-wider mb-4 px-2 w-full select-none"
      >
        <CalendarClock size={16} />
        <span>Radar de Amanhã ({tasks.length})</span>
        <div className="flex-1" /> {/* Empurra a setinha para o canto direito */}
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {/* A lista do futuro: note o overflow hidden e a transição suave */}
      <div 
        className={`flex flex-col transition-all duration-500 ease-in-out overflow-hidden
          ${isOpen ? "max-h-250 opacity-70 hover:opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            id={task.id}
            title={task.title}
            isCompleted={task.isCompleted}
            isRollover={false} // Amanhã não tem rollover, é o futuro
          />
        ))}
      </div>
    </div>
  );
}