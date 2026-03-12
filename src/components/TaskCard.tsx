"use client";

import { useTransition } from "react";
import { Check, Clock, Trash2 } from "lucide-react";
// Importamos a nova função deleteTask
import { toggleTask, deleteTask } from "@/lib/actions/tasks-actions";

interface TaskCardProps {
  id: string;
  title: string;
  isCompleted: boolean;
  isRollover?: boolean;
}

export default function TaskCard({ id, title, isCompleted, isRollover = false }: TaskCardProps) {
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    startTransition(() => {
      toggleTask(id, !isCompleted);
    });
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation(); // O escudo: Impede que o clique no lixo ative o "check" da tarefa
    startTransition(() => {
      deleteTask(id);
    });
  };

  return (
    <div
      className={`group relative flex items-center gap-4 p-4 mb-3 bg-surface rounded-2xl border border-border-light transition-all duration-300 ease-out cursor-pointer select-none
        ${isCompleted ? "opacity-40 scale-[0.98] shadow-none" : "shadow-soft hover:shadow-md"}
        ${isPending ? "animate-pulse" : ""}
      `}
      onClick={handleToggle}
    >
      <div
        className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors duration-200 
          ${isCompleted
            ? "bg-accent-mint border-accent-mint text-white"
            : "border-border-light group-hover:border-accent-orange"
          }
        `}
      >
        {isCompleted && <Check size={14} strokeWidth={3} />}
      </div>

      {/* Adicionámos um pr-10 aqui para o texto não ficar por cima do ícone do lixo */}
      <div className="flex-1 flex flex-col justify-center pr-10">
        <p className={`text-foreground font-medium transition-all duration-300 ${isCompleted ? "line-through text-muted" : ""}`}>
          {title}
        </p>

        {isRollover && !isCompleted && (
          <div className="flex items-center gap-1 mt-1 text-xs text-accent-orange opacity-80 font-medium">
            <Clock size={12} strokeWidth={2.5} />
            <span>Sobrou de ontem</span>
          </div>
        )}
      </div>

      {/* O Botão de Fricção Zero (Subtil e Letal) */}
      <button
        onClick={handleDelete}
        className="absolute right-4 p-2 text-border-light hover:text-red-500 hover:bg-red-500/10 rounded-full transition-all duration-200 md:opacity-0 md:group-hover:opacity-100"
        aria-label="Excluir tarefa"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}