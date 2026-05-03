import { motion } from "framer-motion";
import type { StrengthLabel } from "@/utils/strengthEvaluator";

interface StrengthMeterProps {
  score: number;
  label: StrengthLabel;
}

export function StrengthMeter({ score, label }: StrengthMeterProps) {
  const barColor =
    score >= 80 ? "bg-emerald-500" :
    score >= 58 ? "bg-emerald-400" :
    score >= 38 ? "bg-amber-400" :
    "bg-rose-500";

  const labelColor =
    score >= 80 ? "text-emerald-400" :
    score >= 58 ? "text-emerald-400" :
    score >= 38 ? "text-amber-400" :
    "text-rose-400";

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm font-medium">
        <span className="text-slate-400">Strength</span>
        <span className={`font-semibold transition-colors duration-300 ${labelColor}`} data-testid="strength-label">
          {label}
        </span>
      </div>
      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${barColor}`}
          initial={{ width: 0 }}
          animate={{ width: `${Math.max(2, score)}%` }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          data-testid="strength-bar"
        />
      </div>
    </div>
  );
}
