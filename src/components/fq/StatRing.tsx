import { motion } from "framer-motion";

interface StatRingProps {
  value: number;
  max: number;
  label: string;
  unit?: string;
  color?: "primary" | "xp" | "accent" | "gold" | "streak";
  size?: number;
}

const colorMap = {
  primary: "var(--primary)",
  xp: "var(--xp)",
  accent: "var(--accent)",
  gold: "var(--gold)",
  streak: "var(--streak)",
};

export function StatRing({ value, max, label, unit, color = "primary", size = 110 }: StatRingProps) {
  const r = (size - 12) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(1, value / max);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--border)" strokeWidth={8} fill="none" />
          <motion.circle
            cx={size / 2} cy={size / 2} r={r}
            stroke={colorMap[color]} strokeWidth={8} strokeLinecap="round" fill="none"
            initial={{ strokeDasharray: `0 ${c}` }}
            animate={{ strokeDasharray: `${c * pct} ${c}` }}
            transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
            style={{ filter: `drop-shadow(0 0 8px ${colorMap[color]})` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl font-bold leading-none tabular-nums">
            {value.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}
          </span>
          {unit && <span className="mt-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">{unit}</span>}
        </div>
      </div>
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
    </div>
  );
}
