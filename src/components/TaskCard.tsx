"use client";

import { useState } from "react";
import { Check, Clock } from "lucide-react";

interface TaskCardProps {
  title: string;
  isRollover?: boolean;
}

export default function TaskCard({ title, isRollover = false }: TaskCardProps) {
  const [isDone, setIsDone] = useState(false);

  return (
    <div
      className={`group flex items-center gap-4 p-4 mb-3 bg-surface rounded-2xl border border-border-light transition-all duration-300 ease-out cursor-pointer select-none
        ${isDone ? "opacity-40 scale-[0.98] shadow-none" : "shadow-soft hover:shadow-md"}
      `}
      onClick={() => setIsDone(!isDone)}
    >
      {/* O Gatilho de Check */}
      <div
        className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors duration-200 
          ${isDone
            ? "bg-accent-mint border-accent-mint text-white"
            : "border-border-light group-hover:border-accent-orange"
          }
        `}
      >
        {isDone && <Check size={14} strokeWidth={3} />}
      </div>

      {/* O Conteúdo da Meta */}
      <div className="flex-1 flex flex-col justify-center">
        <p
          className={`text-foreground font-medium transition-all duration-300 
            ${isDone ? "line-through text-muted" : ""}
          `}
        >
          {title}
        </p>

        {/* O marcador visual de "Ontem" */}
        {isRollover && !isDone && (
          <div className="flex items-center gap-1 mt-1 text-xs text-accent-orange opacity-80 font-medium">
            <Clock size={12} strokeWidth={2.5} />
            <span>Atrasado</span>
          </div>
        )}
      </div>
    </div>
  );
}