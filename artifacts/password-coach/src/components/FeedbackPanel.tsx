import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, Lightbulb, AlertTriangle, AlertCircle, Info } from "lucide-react";
import type { FeedbackItem, Severity, StrengthLabel } from "@/utils/strengthEvaluator";
import { educationMap } from "@/utils/educationMap";
import { CopySection } from "@/components/CopySection";

interface FeedbackPanelProps {
  score: number;
  label: StrengthLabel;
  strengths: FeedbackItem[];
  weaknesses: FeedbackItem[];
  suggestions: FeedbackItem[];
  isCommonPassword: boolean;
}

const SEVERITY_BADGE: Record<Severity, { label: string; className: string; icon: React.ReactNode }> = {
  high: {
    label: "High risk",
    className: "bg-rose-500/15 text-rose-400 border border-rose-500/20",
    icon: <AlertTriangle className="h-3 w-3" />,
  },
  medium: {
    label: "Medium",
    className: "bg-amber-500/15 text-amber-400 border border-amber-500/20",
    icon: <AlertCircle className="h-3 w-3" />,
  },
  low: {
    label: "Low",
    className: "bg-slate-500/15 text-slate-400 border border-slate-500/20",
    icon: <Info className="h-3 w-3" />,
  },
};

export function FeedbackPanel({
  score,
  label,
  strengths,
  weaknesses,
  suggestions,
  isCommonPassword,
}: FeedbackPanelProps) {
  const hasContent = strengths.length > 0 || weaknesses.length > 0 || suggestions.length > 0;
  if (!hasContent) return null;

  return (
    <div className="space-y-3">
      {isCommonPassword && (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-start gap-3 p-3 rounded-lg bg-rose-500/10 border border-rose-500/25"
        >
          <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-rose-400">High-risk: widely known password</p>
            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
              This password appears in breach databases and attacker wordlists. It should never be used on any account.
            </p>
          </div>
        </motion.div>
      )}

      <WeaknessSection items={weaknesses} />
      <StrengthsSection items={strengths} />
      <SuggestionsSection items={suggestions} />

      <CopySection
        score={score}
        label={label}
        strengths={strengths}
        weaknesses={weaknesses}
        suggestions={suggestions}
      />
    </div>
  );
}

function WeaknessSection({ items }: { items: FeedbackItem[] }) {
  if (items.length === 0) return null;
  return (
    <Section label="Weaknesses" labelColor="text-rose-400">
      <AnimatePresence mode="popLayout">
        {items.map((item, i) => {
          const badge = SEVERITY_BADGE[item.severity];
          const edu = educationMap[item.key];
          return (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2, delay: i * 0.04 }}
              className="rounded-lg bg-slate-900/60 border border-slate-800 p-3 space-y-1.5"
              layout
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <XCircle className="h-3.5 w-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-200 font-medium leading-snug">{item.text}</span>
                </div>
                <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full shrink-0 ${badge.className}`}>
                  {badge.icon}
                  {badge.label}
                </span>
              </div>
              {edu && (
                <p className="text-xs text-slate-500 leading-relaxed pl-5">{edu.explanation}</p>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </Section>
  );
}

function StrengthsSection({ items }: { items: FeedbackItem[] }) {
  if (items.length === 0) return null;
  return (
    <Section label="Strengths" labelColor="text-emerald-400">
      <ul className="space-y-1.5">
        <AnimatePresence mode="popLayout">
          {items.map((item, i) => (
            <motion.li
              key={item.key}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18, delay: i * 0.04 }}
              className="flex items-center gap-2 text-sm text-slate-300"
              layout
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              {item.text}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </Section>
  );
}

function SuggestionsSection({ items }: { items: FeedbackItem[] }) {
  if (items.length === 0) return null;
  return (
    <Section label="Suggestions" labelColor="text-amber-400">
      <ul className="space-y-1.5">
        <AnimatePresence mode="popLayout">
          {items.map((item, i) => {
            const edu = educationMap[item.key];
            return (
              <motion.li
                key={item.key}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.18, delay: i * 0.04 }}
                className="rounded-lg bg-slate-900/40 border border-slate-800/60 p-3 space-y-1"
                layout
              >
                <div className="flex items-start gap-2">
                  <Lightbulb className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-300">{item.text}</span>
                </div>
                {edu && (
                  <p className="text-xs text-slate-500 leading-relaxed pl-5">{edu.explanation}</p>
                )}
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </Section>
  );
}

function Section({
  label,
  labelColor,
  children,
}: {
  label: string;
  labelColor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <p className={`text-xs font-semibold uppercase tracking-wider ${labelColor}`}>{label}</p>
      {children}
    </div>
  );
}
