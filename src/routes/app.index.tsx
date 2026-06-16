import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroHUD } from "@/components/fq/HeroHUD";
import { MissionCard } from "@/components/fq/MissionCard";
import { StatRing } from "@/components/fq/StatRing";
import { missions, workoutToday, achievements } from "@/lib/mock-data";
import { AchievementTile } from "@/components/fq/AchievementTile";
import { ArrowRight, Dumbbell, Sparkles } from "lucide-react";

export const Route = createFileRoute("/app/")({
  head: () => ({
    meta: [
      { title: "Dashboard — FitQuest AI" },
      { name: "description", content: "Sua central de evolução: XP, missões diárias e treino do dia." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const dailies = missions.filter((m) => m.type === "daily");
  const recentAch = achievements.filter((a) => a.unlocked).slice(0, 4);

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6">
      <HeroHUD />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-border bg-card p-4">
          <StatRing value={7820} max={10000} label="Passos" unit="hoje" color="accent" />
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <StatRing value={2.1} max={3} label="Hidratação" unit="litros" color="accent" />
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <StatRing value={7.2} max={8} label="Sono" unit="horas" color="primary" />
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <StatRing value={520} max={650} label="Calorias" unit="ativas" color="streak" />
        </div>
      </div>

      <section>
        <Header title="Missões de hoje" href="/app/missions" label="Ver todas" />
        <div className="grid gap-3 lg:grid-cols-2">
          {dailies.map((m) => <MissionCard key={m.id} mission={m} />)}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="mb-1 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                <Dumbbell className="h-3.5 w-3.5" /> Treino do dia
              </div>
              <h3 className="font-display text-xl font-bold">{workoutToday.name}</h3>
              <p className="text-sm text-muted-foreground">{workoutToday.duration} · {workoutToday.exercises.length} exercícios</p>
            </div>
            <Link
              to="/app/workouts"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-primary px-4 py-2 font-display text-sm font-semibold text-primary-foreground shadow-glow"
            >
              Começar <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="divide-y divide-border/60">
            {workoutToday.exercises.slice(0, 4).map((e) => (
              <li key={e.name} className="flex items-center justify-between py-2.5">
                <span className="font-medium">{e.name}</span>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {e.sets}× {e.reps} · {e.load}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-primary/30 bg-gradient-card p-5">
          <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-widest text-primary-glow">
            <Sparkles className="h-3.5 w-3.5" /> IA Coach
          </div>
          <h3 className="mb-2 font-display text-lg font-bold">Análise da semana</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Seu volume de treino subiu <span className="font-semibold text-xp">+18%</span> vs. semana
            passada. Sono médio caiu para 7.1h — priorize 30 min a mais hoje para manter o ritmo de
            hipertrofia.
          </p>
          <div className="mt-4 rounded-xl border border-border bg-background/40 p-3 text-xs">
            <span className="font-semibold text-foreground">Probabilidade de bater a meta semanal:</span>{" "}
            <span className="font-display text-base font-bold text-xp">82%</span>
          </div>
        </div>
      </section>

      <section>
        <Header title="Conquistas recentes" href="/app/achievements" label="Ver todas" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {recentAch.map((a) => <AchievementTile key={a.id} a={a} />)}
        </div>
      </section>
    </div>
  );
}

function Header({ title, href, label }: { title: string; href: string; label: string }) {
  return (
    <div className="mb-3 flex items-end justify-between">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <Link to={href} className="inline-flex items-center gap-1 text-xs font-semibold text-primary-glow hover:underline">
        {label} <ArrowRight className="h-3 w-3" />
      </Link>
    </div>
  );
}
