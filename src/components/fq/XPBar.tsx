import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface XPBarProps {
  value: number;
  max: number;
  label?: string;
  className?: string;
  showNumbers?: boolean;
}

export function XPBar({ value, max, label, className, showNumbers = true }: XPBarProps) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className={cn("w-full", className)}>
      {(label || showNumbers) && (
        <div className="mb-1.5 flex items-end justify-between text-xs">
          <span className="font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
          {showNumbers && (
            <span className="font-display font-semibold">
              <span className="text-xp">{value.toLocaleString()}</span>
              <span className="text-muted-foreground"> / {max.toLocaleString()} XP</span>
            </span>
          )}
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary/60 ring-1 ring-inset ring-border">
        <motion.div
          className="h-full bg-gradient-xp shadow-xp"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </div>
    </div>
  );
}
