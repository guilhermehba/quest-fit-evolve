import { createFileRoute } from "@tanstack/react-router";
import { workoutToday } from "@/lib/mock-data";
import { Play, Clock, Flame } from "lucide-react";

export const Route = createFileRoute("/app/workouts")({
  head: () => ({ meta: [{ title: "Treino — FitQuest AI" }] }),
  component: WorkoutsPage,
});

function WorkoutsPage() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <header className="overflow-hidden rounded-3xl border border-border bg-gradient-card p-6">
        <p className="text-xs uppercase tracking-widest text-primary-glow">Treino do dia</p>
        <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">{workoutToday.name}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> {workoutToday.duration}</span>
          <span className="inline-flex items-center gap-1.5"><Flame className="h-4 w-4 text-streak" /> ~520 kcal</span>
          <span className="rounded-md bg-xp/15 px-2 py-0.5 font-semibold text-xp">+180 XP</span>
        </div>
        <button className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-2.5 font-display font-semibold text-primary-foreground shadow-glow">
          <Play className="h-4 w-4" fill="currentColor" /> Iniciar treino
        </button>
      </header>

      <section className="rounded-2xl border border-border bg-card">
        <div className="grid grid-cols-12 border-b border-border/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          <div className="col-span-5">Exercício</div>
          <div className="col-span-2 text-center">Séries</div>
          <div className="col-span-2 text-center">Reps</div>
          <div className="col-span-2 text-center">Carga</div>
          <div className="col-span-1 text-right">Desc.</div>
        </div>
        <ul>
          {workoutToday.exercises.map((e, i) => (
            <li key={e.name} className="grid grid-cols-12 items-center border-b border-border/40 px-4 py-3 last:border-none">
              <div className="col-span-5 flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-secondary font-display text-xs font-bold text-muted-foreground">
                  {i + 1}
                </span>
                <span className="font-medium">{e.name}</span>
              </div>
              <div className="col-span-2 text-center font-display font-semibold">{e.sets}</div>
              <div className="col-span-2 text-center text-sm tabular-nums">{e.reps}</div>
              <div className="col-span-2 text-center text-sm tabular-nums text-xp">{e.load}</div>
              <div className="col-span-1 text-right text-xs text-muted-foreground tabular-nums">{e.rest}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
