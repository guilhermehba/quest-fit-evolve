import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { students, trainerAlerts } from "@/lib/mock-data";
import { AlertTriangle, ArrowRight, Moon, TrendingDown, UserX, Utensils, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/trainer/")({
  ssr: false,
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth" });
    return { user: data.user };
  },
  head: () => ({ meta: [{ title: "Painel do Trainer — FitQuest AI" }] }),
  component: TrainerDashboard,
});

const alertIcon = { absent: UserX, sleep: Moon, performance: TrendingDown, nutrition: Utensils };
const sevStyle = {
  high: "border-danger/50 bg-danger/10 text-danger",
  medium: "border-streak/50 bg-streak/10 text-streak",
  low: "border-muted-foreground/30 bg-muted text-muted-foreground",
};

function TrainerDashboard() {
  const avgAdesao = Math.round(students.reduce((a, s) => a + s.adesao, 0) / students.length);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="font-display text-lg font-bold">FitQuest <span className="text-primary-glow">/ Trainer</span></Link>
          <div className="flex items-center gap-3">
            <div className="flex h-9 items-center gap-2 rounded-xl bg-secondary/50 px-3 text-sm">
              <Users className="h-4 w-4 text-muted-foreground" /> {students.length} alunos
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary font-display text-sm font-bold text-primary-foreground">MC</div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Bem-vinda, Coach Marina</p>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Hoje na sua academia</h1>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-4">
          {[
            { label: "Alunos ativos", value: students.length, sub: `${students.filter(s => s.alert === null).length} sem alertas`, color: "text-foreground" },
            { label: "Adesão média", value: `${avgAdesao}%`, sub: "+4 pp vs semana passada", color: "text-xp" },
            { label: "Alertas", value: trainerAlerts.length, sub: "1 crítico", color: "text-streak" },
            { label: "Receita mensal", value: "R$ 8.940", sub: "+R$ 1.200", color: "text-xp" },
          ].map((m) => (
            <div key={m.label} className="rounded-2xl border border-border bg-card p-4">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{m.label}</div>
              <div className={cn("mt-1 font-display text-2xl font-bold", m.color)}>{m.value}</div>
              <div className="mt-0.5 text-xs text-muted-foreground">{m.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="lg:col-span-2">
            <h2 className="mb-3 font-display text-xl font-bold">Seus alunos</h2>
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="grid grid-cols-12 border-b border-border/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                <div className="col-span-4">Aluno</div>
                <div className="col-span-3">Objetivo</div>
                <div className="col-span-2 text-center">Nível</div>
                <div className="col-span-2 text-center">Adesão</div>
                <div className="col-span-1 text-right">Status</div>
              </div>
              {students.map((s) => (
                <div key={s.id} className="grid grid-cols-12 items-center border-b border-border/40 px-4 py-3 last:border-none hover:bg-secondary/30">
                  <div className="col-span-4 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary font-display text-xs font-bold">
                      {s.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate font-medium">{s.name}</div>
                      <div className="text-[11px] text-muted-foreground">Último: {s.lastWorkout}</div>
                    </div>
                  </div>
                  <div className="col-span-3 text-sm text-muted-foreground">{s.goal}</div>
                  <div className="col-span-2 text-center font-display font-semibold">{s.level}</div>
                  <div className="col-span-2 text-center">
                    <span className={cn(
                      "rounded-md px-2 py-0.5 text-xs font-semibold tabular-nums",
                      s.adesao >= 85 && "bg-xp/15 text-xp",
                      s.adesao >= 75 && s.adesao < 85 && "bg-streak/15 text-streak",
                      s.adesao < 75 && "bg-danger/15 text-danger",
                    )}>{s.adesao}%</span>
                  </div>
                  <div className="col-span-1 flex justify-end">
                    {s.alert ? <AlertTriangle className="h-4 w-4 text-streak" /> : <span className="h-2 w-2 rounded-full bg-xp" />}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-bold">Alertas inteligentes</h2>
            <div className="flex flex-col gap-2">
              {trainerAlerts.map((a) => {
                const Icon = alertIcon[a.type as keyof typeof alertIcon];
                return (
                  <div key={a.id} className={cn("rounded-xl border p-3", sevStyle[a.severity as keyof typeof sevStyle])}>
                    <div className="flex items-start gap-2.5">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="font-display text-sm font-semibold text-foreground">{a.student}</div>
                        <div className="text-xs">{a.message}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-primary/30 bg-gradient-card p-4">
              <h3 className="font-display text-sm font-bold">IA sugere</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Probabilidade de Pedro Alves abandonar: <span className="font-bold text-danger">68%</span>.
                Enviar mensagem motivacional pode reduzir para ~22%.
              </p>
              <button className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-glow">
                Enviar mensagem <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
