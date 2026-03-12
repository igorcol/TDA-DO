import QuickCapture from "@/components/QuickCapture";
import TaskCard from "@/components/TaskCard";
import { Zap, Target } from "lucide-react";
import prisma from "@/lib/prisma";
import TomorrowSection from "@/components/TomorrowSection";
import { Task } from "@prisma/client";

export default async function Home() {
  const allTasks = await prisma.task.findMany({
    orderBy: { createdAt: "desc" },
  });

  // 1. A Matemática do Tempo Blindada contra o Fuso Horário
  const now = new Date();
  now.setHours(0, 0, 0, 0); // Pega a exata meia-noite de hoje (no seu fuso)

  // Função tática: arranca o UTC da data que vem do Supabase e converte para o dia real
  const getRealDate = (date: Date) => {
    return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  };

  // 2. O Filtro Corrigido (Hoje e Atrasadas)
  const activeTasks = allTasks.filter((t: Task) => {
    if (t.isCompleted) return false;
    return getRealDate(t.targetDate) <= now;
  });
  
  // 3. Metas concluídas HOJE
  const completedTodayTasks = allTasks.filter((t: Task) => {
    if (!t.isCompleted || !t.completedAt) return false;
    const completedDate = new Date(t.completedAt);
    return completedDate >= now;
  });

  // 4. O Radar do Futuro (Amanhã em diante)
  const futureTasks = allTasks.filter((t: Task) => {
    if (t.isCompleted) return false;
    return getRealDate(t.targetDate) > now;
  });

  // Matemática da barra de dopamina
  const totalTasksToday = activeTasks.length + completedTodayTasks.length;
  const progress = totalTasksToday === 0 ? 0 : (completedTodayTasks.length / totalTasksToday) * 100;

  const todayLabel = new Date().toLocaleDateString("pt-BR", {
    weekday: "long", day: "numeric", month: "long",
  }).replace(/^\w/, (c) => c.toUpperCase());

  return (
    <main className="py-12 flex flex-col min-h-screen">
      <header className="mb-10 px-2">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface border border-border-light rounded-full text-xs font-bold text-muted uppercase tracking-wider mb-5 shadow-soft">
          <Target size={14} className="text-accent-orange" />
          <span>{todayLabel}</span>
        </div>
        
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground flex items-center gap-3">
            HOJE
          </h1>
          <div className="w-12 h-12 rounded-full bg-accent-orange/10 flex items-center justify-center">
            <Zap size={24} className="text-accent-orange" />
          </div>
        </div>

        <div className="bg-surface p-4 rounded-2xl border border-border-light shadow-soft">
          <div className="flex justify-between items-end mb-3">
            <div>
              <p className="text-xs font-bold text-muted uppercase tracking-wider mb-1">Motor de Foco</p>
              <p className="text-sm text-foreground font-medium">
                <span className="text-accent-orange font-bold text-lg">{completedTodayTasks.length}</span> de {totalTasksToday} destruídas
              </p>
            </div>
            <span className="text-xs font-bold text-muted">{Math.round(progress)}%</span>
          </div>
          
          <div className="h-2.5 w-full bg-background rounded-full overflow-hidden border border-border-light inset-shadow-sm">
            <div
              className="h-full bg-accent-orange transition-all duration-700 ease-out rounded-full relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute top-0 left-0 right-0 bottom-0 bg-white/20" />
            </div>
          </div>
        </div>
      </header>
      
      <div className="flex-1 flex flex-col pb-24">
        {activeTasks.length === 0 && completedTodayTasks.length === 0 ? (
          <div className="text-center mt-10 mb-8">
            <p className="text-muted font-medium">A mente está limpa. O dia é seu.</p>
          </div>
        ) : (
          <>
            {activeTasks.map((task) => {
              // Aplica a mesma função blindada aqui
              const taskTarget = getRealDate(task.targetDate);
              const isRollover = taskTarget < now;

              return (
                <TaskCard
                  key={task.id}
                  id={task.id}
                  title={task.title}
                  isCompleted={task.isCompleted}
                  isRollover={isRollover}
                />
              );
            })}

            {completedTodayTasks.map((task) => (
              <TaskCard
                key={task.id}
                id={task.id}
                title={task.title}
                isCompleted={task.isCompleted}
                isRollover={false}
              />
            ))}
          </>
        )}

        {/* O Radar de Amanhã entra aqui, isolado e sempre disponível */}
        <TomorrowSection tasks={futureTasks} />
      </div>
      
      <QuickCapture />
    </main>
  );
}