import { StrengthLabel } from "../utils/strengthEvaluator";

interface StrengthMeterProps {
  score: number;
  label: StrengthLabel;
}

export function StrengthMeter({ score, label }: StrengthMeterProps) {
  const getColor = () => {
    if (score >= 60) return "bg-emerald-500";
    if (score >= 40) return "bg-amber-400";
    return "bg-rose-500";
  };

  const getLabelColor = () => {
    if (score >= 60) return "text-emerald-400";
    if (score >= 40) return "text-amber-400";
    return "text-rose-400";
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center text-sm font-medium">
        <span className="text-slate-400">Strength</span>
        <span className={getLabelColor()} data-testid="strength-label">
          {label}
        </span>
      </div>
      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ease-out ${getColor()}`}
          style={{ width: `${Math.max(2, score)}%` }}
          data-testid="strength-bar"
        />
      </div>
    </div>
  );
}
