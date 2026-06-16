import { createFileRoute } from "@tanstack/react-router";
import { leaderboard } from "@/lib/mock-data";
import { Crown } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/leaderboard")({
  head: () => ({ meta: [{ title: "Ranking — FitQuest AI" }] }),
  component: LeaderboardPage,
});

function LeaderboardPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <header>
        <p className="text-xs uppercase tracking-widest text-gold">Arena</p>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Ranking semanal</h1>
        <p className="mt-1 text-muted-foreground">Posições atualizam toda segunda-feira às 00h.</p>
      </header>

      <ol className="flex flex-col gap-2">
        {leaderboard.map((u) => (
          <li
            key={u.rank}
            className={cn(
              "flex items-center gap-4 rounded-2xl border bg-card p-3.5 transition",
              u.isYou ? "border-primary/60 bg-gradient-card shadow-glow" : "border-border",
              u.rank === 1 && "ring-1 ring-gold/40",
            )}
          >
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold",
                u.rank === 1 && "bg-gradient-gold text-background",
                u.rank === 2 && "bg-secondary text-foreground",
                u.rank === 3 && "bg-streak/30 text-streak",
                u.rank > 3 && "bg-background text-muted-foreground",
              )}
            >
              {u.rank <= 3 ? <Crown className="h-5 w-5" fill="currentColor" /> : `#${u.rank}`}
            </div>
            <div className="text-2xl">{u.avatar}</div>
            <div className="min-w-0 flex-1">
              <div className="truncate font-display font-semibold">{u.name}</div>
              <div className="text-xs text-muted-foreground">Nível {u.level} · streak {u.streak}d</div>
            </div>
            <div className="text-right">
              <div className="font-display text-lg font-bold text-xp tabular-nums">{u.xp.toLocaleString("pt-BR")}</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">XP total</div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
