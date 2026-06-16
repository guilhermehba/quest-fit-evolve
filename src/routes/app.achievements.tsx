import { createFileRoute } from "@tanstack/react-router";
import { AchievementTile } from "@/components/fq/AchievementTile";
import { achievements, hero } from "@/lib/mock-data";

export const Route = createFileRoute("/app/achievements")({
  head: () => ({ meta: [{ title: "Conquistas — FitQuest AI" }] }),
  component: AchievementsPage,
});

function AchievementsPage() {
  const unlocked = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <header className="overflow-hidden rounded-3xl border border-border bg-gradient-card p-6">
        <p className="text-xs uppercase tracking-widest text-gold">Hall da fama</p>
        <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">{hero.name}</h1>
        <p className="text-sm text-muted-foreground">{hero.class} · Nível {hero.level}</p>

        <div className="mt-5 flex items-center gap-5">
          <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-gold text-5xl shadow-[0_0_32px_-4px_oklch(0.82_0.16_85/0.7)]">
            ⚡
          </div>
          <div>
            <div className="font-display text-3xl font-bold">{unlocked}<span className="text-muted-foreground">/{achievements.length}</span></div>
            <p className="text-sm text-muted-foreground">conquistas desbloqueadas</p>
            <div className="mt-2 flex gap-2 text-[10px] uppercase tracking-wider">
              <span className="rounded-md bg-gold/15 px-2 py-0.5 font-semibold text-gold">Título: Imparável</span>
              <span className="rounded-md bg-primary/15 px-2 py-0.5 font-semibold text-primary-glow">Moldura: Épica</span>
            </div>
          </div>
        </div>
      </header>

      <section>
        <h2 className="mb-3 font-display text-xl font-bold">Todas as conquistas</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {achievements.map((a) => <AchievementTile key={a.id} a={a} />)}
        </div>
      </section>
    </div>
  );
}
