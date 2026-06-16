import { Lock } from "lucide-react";
import type { Achievement } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const rarityRing: Record<Achievement["rarity"], string> = {
  common: "ring-muted-foreground/30",
  rare: "ring-accent/60",
  epic: "ring-primary/70",
  legendary: "ring-gold/80",
};
const rarityGlow: Record<Achievement["rarity"], string> = {
  common: "",
  rare: "shadow-[0_0_24px_-6px_oklch(0.78_0.16_200/0.6)]",
  epic: "shadow-glow",
  legendary: "shadow-[0_0_32px_-4px_oklch(0.82_0.16_85/0.8)]",
};
const rarityLabel: Record<Achievement["rarity"], string> = {
  common: "Comum", rare: "Raro", epic: "Épico", legendary: "Lendário",
};

export function AchievementTile({ a }: { a: Achievement }) {
  return (
    <div
      className={cn(
        "group relative flex flex-col items-center gap-2 rounded-2xl border bg-card p-4 text-center transition",
        "ring-2 ring-inset",
        a.unlocked ? rarityRing[a.rarity] : "ring-border opacity-60",
        a.unlocked && rarityGlow[a.rarity],
      )}
    >
      <div
        className={cn(
          "relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-card text-3xl",
          !a.unlocked && "grayscale",
        )}
      >
        {a.icon}
        {!a.unlocked && (
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-background/60 backdrop-blur-sm">
            <Lock className="h-5 w-5 text-muted-foreground" />
          </div>
        )}
      </div>
      <h4 className="font-display text-sm font-semibold leading-tight">{a.title}</h4>
      <p className="line-clamp-2 text-[11px] text-muted-foreground">{a.description}</p>
      <div className="mt-1 flex items-center gap-1.5 text-[10px] uppercase tracking-wider">
        <span
          className={cn(
            "rounded-md px-1.5 py-0.5 font-semibold",
            a.rarity === "legendary" && "bg-gold/15 text-gold",
            a.rarity === "epic" && "bg-primary/15 text-primary-glow",
            a.rarity === "rare" && "bg-accent/15 text-accent",
            a.rarity === "common" && "bg-muted text-muted-foreground",
          )}
        >
          {rarityLabel[a.rarity]}
        </span>
        {a.date && <span className="text-muted-foreground">{a.date}</span>}
      </div>
    </div>
  );
}
