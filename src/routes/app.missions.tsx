import { createFileRoute } from "@tanstack/react-router";
import { MissionCard } from "@/components/fq/MissionCard";
import { missions } from "@/lib/mock-data";

export const Route = createFileRoute("/app/missions")({
  head: () => ({ meta: [{ title: "Missões — FitQuest AI" }] }),
  component: MissionsPage,
});

function MissionsPage() {
  const groups = [
    { key: "daily", label: "Diárias", desc: "Renovam toda meia-noite" },
    { key: "weekly", label: "Semanais", desc: "Renovam toda segunda-feira" },
    { key: "custom", label: "Do seu coach", desc: "Personalizadas por Marina Costa" },
  ] as const;

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8">
      <header>
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Quest log</p>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Suas missões</h1>
        <p className="mt-1 text-muted-foreground">Complete missões, ganhe XP, evolua de nível.</p>
      </header>

      {groups.map((g) => {
        const list = missions.filter((m) => m.type === g.key);
        const totalXp = list.reduce((a, m) => a + m.xp, 0);
        return (
          <section key={g.key}>
            <div className="mb-3 flex items-end justify-between">
              <div>
                <h2 className="font-display text-xl font-bold">{g.label}</h2>
                <p className="text-xs text-muted-foreground">{g.desc}</p>
              </div>
              <span className="rounded-md bg-xp/15 px-2 py-1 font-display text-sm font-bold text-xp">
                +{totalXp} XP disponíveis
              </span>
            </div>
            <div className="grid gap-3 lg:grid-cols-2">
              {list.map((m) => <MissionCard key={m.id} mission={m} />)}
            </div>
          </section>
        );
      })}
    </div>
  );
}
