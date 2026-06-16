import { cn } from "@/lib/utils";

export function LevelBadge({ level, className }: { level: number; className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-primary font-display text-xl font-bold text-primary-foreground shadow-glow",
        className,
      )}
    >
      <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-background px-1.5 text-[9px] font-semibold uppercase tracking-widest text-muted-foreground">
        Nv
      </span>
      {level}
    </div>
  );
}
