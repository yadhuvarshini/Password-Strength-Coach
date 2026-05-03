import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Info } from "lucide-react";
import { PasswordInput } from "@/components/PasswordInput";
import { StrengthMeter } from "@/components/StrengthMeter";
import { FeedbackPanel } from "@/components/FeedbackPanel";
import { PassphraseGuide } from "@/components/PassphraseGuide";
import { evaluatePasswordStrength } from "@/utils/strengthEvaluator";
import { Card, CardContent } from "@/components/ui/card";

interface CoachContainerProps {
  embedded?: boolean;
}

export function CoachContainer({ embedded = false }: CoachContainerProps) {
  const [password, setPassword] = useState("");
  const result = useMemo(() => evaluatePasswordStrength(password), [password]);
  const handlePasswordChange = useCallback((v: string) => setPassword(v), []);

  const inner = (
    <div className="w-full max-w-md mx-auto space-y-5" data-password-hygiene-coach>
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-2">
          <Shield className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Password Hygiene Coach
        </h1>
        <p className="text-sm text-slate-400">
          A private space to test your security.
        </p>
      </div>

      <Card className="border-border bg-card shadow-xl shadow-black/20">
        <CardContent className="p-6 space-y-5">
          <PasswordInput value={password} onChange={handlePasswordChange} />
          <StrengthMeter score={result.score} label={result.label} />
        </CardContent>
      </Card>

      <AnimatePresence>
        {password.trim().length > 0 && (
          <motion.div
            key="feedback"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            layout
          >
            <FeedbackPanel
              score={result.score}
              label={result.label}
              strengths={result.strengths}
              weaknesses={result.weaknesses}
              suggestions={result.suggestions}
              isCommonPassword={result.isCommonPassword}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <PassphraseGuide />

      <div className="flex items-start gap-3 p-4 bg-slate-900/50 rounded-lg border border-slate-800">
        <Info className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
        <p className="text-xs text-slate-500 leading-relaxed">
          All evaluation happens in your browser using local JavaScript. No password data is ever sent to a server, logged, or stored in any form.
        </p>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div className="w-full overflow-y-auto py-6 px-4">
        {inner}
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] w-full flex items-start justify-center p-4 pt-12 pb-12 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="w-full"
      >
        {inner}
      </motion.div>
    </div>
  );
}
