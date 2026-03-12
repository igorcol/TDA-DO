"use client"; // Precisamos do use client aqui agora para pegar a data do navegador

import QuickCapture from "@/components/QuickCapture";
import TaskCard from "@/components/TaskCard";
import { Zap, Target } from "lucide-react";

export default function Home() {
  // Mais pra frente o Supabase vai calcular isso.
  // Coloquei 1 concluída aqui só para você ver a barra laranja ganhando vida na sua tela.
  const totalTasks = 3;
  const completedTasks = 1; 
  const progress = (completedTasks / totalTasks) * 100;

  // Pegando a data real formatada com a primeira letra maiúscula
  const today = new Date().toLocaleDateString('pt-BR', { 
    weekday: 'long', day: 'numeric', month: 'long' 
  }).replace(/^\w/, (c) => c.toUpperCase());

  return (
    <main className="py-12 flex flex-col min-h-screen">
      <header className="mb-10 px-2">
        {/* Badge Tático de Ancoragem */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface border border-border-light rounded-full text-xs font-bold text-muted uppercase tracking-wider mb-5 shadow-soft">
          <Target size={14} className="text-accent-orange" />
          <span>{today}</span>
        </div>
        
        {/* Título com Impacto */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground flex items-center gap-3">
            HOJE
          </h1>
          {/* O Ícone de Energia - pulsa sutilmente */}
          <div className="w-12 h-12 rounded-full bg-accent-orange/10 flex items-center justify-center">
            <Zap size={24} className="text-accent-orange" />
          </div>
        </div>

        {/* A Barra de Dopamina (Motor de Foco) */}
        <div className="bg-surface p-4 rounded-2xl border border-border-light shadow-soft">
          <div className="flex justify-between items-end mb-3">
            <div>
              <p className="text-xs font-bold text-muted uppercase tracking-wider mb-1">Motor de Foco</p>
              <p className="text-sm text-foreground font-medium">
                <span className="text-accent-orange font-bold text-lg">{completedTasks}</span> de {totalTasks} destruídas
              </p>
            </div>
            <span className="text-xs font-bold text-muted">
              {Math.round(progress)}%
            </span>
          </div>
          
          {/* A Barra Física */}
          <div className="h-2.5 w-full bg-background rounded-full overflow-hidden border border-border-light inset-shadow-sm">
            <div
              className="h-full bg-accent-orange transition-all duration-700 ease-out rounded-full relative"
              style={{ width: `${progress}%` }}
            >
              {/* Brilho interno na barra para dar um ar premium */}
              <div className="absolute top-0 left-0 right-0 bottom-0 bg-white/20" />
            </div>
          </div>
        </div>
      </header>
      
      {/* O Campo de Batalha (Lista de Metas) */}
      <div className="flex-1 flex flex-col pb-24">
        {/* Deixei um espaço um pouco maior entre os cards agora */}
        <TaskCard title="Estruturar DB do TDA-DO" isRollover={true} />
        <TaskCard title="Treino pesado" />
        <TaskCard title="Revisar material de ADS e organizar a semana" />
      </div>
      
      <QuickCapture />
    </main>
  );
}