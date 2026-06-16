import { motion } from "framer-motion";
import { Check, Droplet, Footprints, Moon, Dumbbell, Apple, Sparkles } from "lucide-react";
import type { Mission } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const iconMap = {
  treino: Dumbbell, agua: Droplet, passos: Footprints, sono: Moon, nutricao: Apple,
};

const typeStyles = {
  daily: "border-quest/30 bg-quest/5",
  weekly: "border-primary/30 bg-primary/5",
  custom: "border-gold/30 bg-gold/5",
};

const typeLabel = { daily: "Diária", weekly: "Semanal", custom: "Personalizada" };

export function MissionCard({ mission }: { mission: Mission }) {
  const Icon = iconMap[mission.category];
  const pct = Math.min(100, (mission.progress / mission.goal) * 100);
  const done = mission.done || pct >= 100;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-card p-4 transition-colors",
        typeStyles[mission.type],
        done && "opacity-70",
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background/60 ring-1 ring-border",
            done && "bg-xp/20 ring-xp/40",
          )}
        >
          {done ? <Check className="h-5 w-5 text-xp" /> : <Icon className="h-5 w-5 text-foreground" />}
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {typeLabel[mission.type]}
            </span>
            {mission.type === "custom" && <Sparkles className="h-3 w-3 text-gold" />}
          </div>
          <h3 className={cn("truncate font-display font-semibold", done && "line-through text-muted-foreground")}>
            {mission.title}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{mission.description}</p>

          <div className="mt-3 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
              <motion.div
                className={cn("h-full rounded-full", done ? "bg-xp" : "bg-gradient-primary")}
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              />
            </div>
            <span className="text-xs font-medium tabular-nums text-muted-foreground">
              {mission.progress.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}/
              {mission.goal.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-end">
          <span className="rounded-md bg-xp/15 px-2 py-0.5 font-display text-sm font-bold text-xp">
            +{mission.xp}
          </span>
          <span className="mt-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">XP</span>
        </div>
      </div>
    </motion.div>
  );
}
