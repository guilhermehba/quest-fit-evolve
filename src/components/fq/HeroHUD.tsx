import { motion } from "framer-motion";
import { LevelBadge } from "./LevelBadge";
import { StreakFlame } from "./StreakFlame";
import { XPBar } from "./XPBar";
import { hero } from "@/lib/mock-data";
import { Crown, Zap } from "lucide-react";

export function HeroHUD() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-3xl border border-border bg-gradient-card p-5 sm:p-6"
    >
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div
        className="absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-50 blur-3xl"
        style={{ background: "var(--gradient-primary)" }}
      />

      <div className="relative flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <LevelBadge level={hero.level} />
          <div className="min-w-0 flex-1">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">{hero.class}</p>
            <h1 className="truncate font-display text-2xl font-bold sm:text-3xl">{hero.name}</h1>
          </div>
          <StreakFlame days={hero.streak} />
        </div>

        <XPBar value={hero.xp} max={hero.xpToNext} label={`Próximo nível em ${(hero.xpToNext - hero.xp).toLocaleString()} XP`} />

        <div className="grid grid-cols-3 gap-3 pt-1">
          <Stat icon={<Zap className="h-3.5 w-3.5 text-xp" />} label="XP total" value={hero.totalXp.toLocaleString("pt-BR")} />
          <Stat icon={<Crown className="h-3.5 w-3.5 text-gold" />} label="Ranking" value={`#${hero.rank}`} />
          <Stat label="Esta semana" value={`${hero.weeklyXp.toLocaleString("pt-BR")} XP`} sub={`Meta ${hero.weeklyGoal.toLocaleString("pt-BR")}`} />
        </div>
      </div>
    </motion.div>
  );
}

function Stat({ icon, label, value, sub }: { icon?: React.ReactNode; label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-border/60 bg-background/40 p-2.5">
      <div className="mb-0.5 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">
        {icon}
        {label}
      </div>
      <div className="font-display text-lg font-bold leading-tight">{value}</div>
      {sub && <div className="text-[10px] text-muted-foreground">{sub}</div>}
    </div>
  );
}
