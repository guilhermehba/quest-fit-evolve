import { Flame } from "lucide-react";

export function StreakFlame({ days }: { days: number }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-streak/40 bg-streak/10 px-3 py-1.5">
      <Flame className="h-4 w-4 text-streak animate-flame" fill="currentColor" />
      <span className="font-display text-sm font-semibold text-streak">{days}</span>
      <span className="text-xs text-muted-foreground">dias</span>
    </div>
  );
}
