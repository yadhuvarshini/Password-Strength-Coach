import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, Lightbulb } from "lucide-react";
import type { StrengthLabel } from "@/utils/strengthEvaluator";

interface StrengthMeterProps {
  score: number;
  label: StrengthLabel;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export function StrengthMeter({ score, label, strengths, weaknesses, suggestions }: StrengthMeterProps) {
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

  const hasAny = strengths.length > 0 || weaknesses.length > 0 || suggestions.length > 0;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center text-sm font-medium">
        <span className="text-slate-400">Strength</span>
        <span className={labelColor} data-testid="strength-label">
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

      <AnimatePresence>
        {hasAny && (
          <motion.div
            key="categories"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-3 pt-1"
          >
            <FeedbackCategory
              items={strengths}
              icon={<CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />}
              label="Strengths"
              labelColor="text-emerald-400"
              itemColor="text-slate-300"
            />
            <FeedbackCategory
              items={weaknesses}
              icon={<XCircle className="h-3.5 w-3.5 text-rose-400 shrink-0 mt-0.5" />}
              label="Weaknesses"
              labelColor="text-rose-400"
              itemColor="text-slate-300"
            />
            <FeedbackCategory
              items={suggestions}
              icon={<Lightbulb className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />}
              label="Suggestions"
              labelColor="text-amber-400"
              itemColor="text-slate-400"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FeedbackCategoryProps {
  items: string[];
  icon: React.ReactNode;
  label: string;
  labelColor: string;
  itemColor: string;
}

function FeedbackCategory({ items, icon, label, labelColor, itemColor }: FeedbackCategoryProps) {
  if (items.length === 0) return null;

  return (
    <div className="space-y-1.5">
      <p className={`text-xs font-semibold uppercase tracking-wider ${labelColor}`}>{label}</p>
      <ul className="space-y-1.5">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
              className={`flex items-start gap-2 text-sm ${itemColor}`}
            >
              {icon}
              <span>{item}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
