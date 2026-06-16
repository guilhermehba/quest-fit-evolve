import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { sleepSeries, stepsSeries, weightSeries } from "@/lib/mock-data";

export const Route = createFileRoute("/app/progress")({
  head: () => ({ meta: [{ title: "Progresso — FitQuest AI" }] }),
  component: ProgressPage,
});

const tooltipStyle = {
  backgroundColor: "oklch(0.21 0.035 270)",
  border: "1px solid oklch(0.3 0.04 270 / 0.6)",
  borderRadius: 12,
  fontSize: 12,
};

function ProgressPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <header>
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Status do herói</p>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Evolução</h1>
        <p className="mt-1 text-muted-foreground">Métricas corporais, sono, passos — tudo o que importa.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Peso atual", value: "80.5 kg", delta: "-3.7 kg", color: "text-xp" },
          { label: "Meta", value: "80 kg", delta: "0.5 kg restantes", color: "text-muted-foreground" },
          { label: "% Gordura", value: "18.2%", delta: "-2.1 pp", color: "text-xp" },
          { label: "Massa magra", value: "65.8 kg", delta: "+1.4 kg", color: "text-xp" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-4">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
            <div className="mt-1 font-display text-2xl font-bold">{s.value}</div>
            <div className={`mt-0.5 text-xs font-medium ${s.color}`}>{s.delta}</div>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-border bg-card p-5">
        <h2 className="mb-4 font-display text-lg font-bold">Peso × Meta (8 semanas)</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weightSeries} margin={{ top: 5, right: 12, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.68 0.22 295)" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="oklch(0.68 0.22 295)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(0.3 0.04 270 / 0.3)" vertical={false} />
              <XAxis dataKey="day" stroke="oklch(0.68 0.03 270)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.68 0.03 270)" fontSize={11} tickLine={false} axisLine={false} domain={[78, 86]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="peso" stroke="oklch(0.78 0.2 310)" strokeWidth={2.5} fill="url(#g1)" />
              <Line type="monotone" dataKey="meta" stroke="oklch(0.78 0.22 145)" strokeWidth={2} strokeDasharray="4 4" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-5">
          <h2 className="mb-4 font-display text-lg font-bold">Sono — últimos 7 dias</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sleepSeries} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="oklch(0.3 0.04 270 / 0.3)" vertical={false} />
                <XAxis dataKey="day" stroke="oklch(0.68 0.03 270)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="oklch(0.68 0.03 270)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "oklch(0.3 0.04 270 / 0.3)" }} />
                <Bar dataKey="horas" fill="oklch(0.7 0.18 260)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5">
          <h2 className="mb-4 font-display text-lg font-bold">Passos — últimos 7 dias</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stepsSeries} margin={{ top: 5, right: 12, left: -10, bottom: 0 }}>
                <CartesianGrid stroke="oklch(0.3 0.04 270 / 0.3)" vertical={false} />
                <XAxis dataKey="day" stroke="oklch(0.68 0.03 270)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="oklch(0.68 0.03 270)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="passos" stroke="oklch(0.78 0.16 200)" strokeWidth={3} dot={{ r: 4, fill: "oklch(0.78 0.16 200)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
}
