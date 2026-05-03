import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Shield, Info } from "lucide-react";
import { PasswordInput } from "@/components/PasswordInput";
import { StrengthMeter } from "@/components/StrengthMeter";
import { FeedbackPanel } from "@/components/FeedbackPanel";
import { PassphraseGuide } from "@/components/PassphraseGuide";
import { evaluatePasswordStrength } from "@/utils/strengthEvaluator";
import { Card, CardContent } from "@/components/ui/card";

function App() {
  const [password, setPassword] = useState("");
  const result = useMemo(() => evaluatePasswordStrength(password), [password]);

  return (
    <div className="min-h-[100dvh] w-full flex items-start justify-center p-4 pt-12 pb-12 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md space-y-5"
      >
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-center space-y-2"
        >
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-2">
            <Shield className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Password Hygiene Coach
          </h1>
          <p className="text-sm text-slate-400">
            A private space to test your security.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card className="border-border bg-card shadow-xl shadow-black/20">
            <CardContent className="p-6 space-y-5">
              <PasswordInput value={password} onChange={setPassword} />
              <StrengthMeter score={result.score} label={result.label} />
            </CardContent>
          </Card>
        </motion.div>

        {password && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <FeedbackPanel
              strengths={result.strengths}
              weaknesses={result.weaknesses}
              suggestions={result.suggestions}
              isCommonPassword={result.isCommonPassword}
            />
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          <PassphraseGuide />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="flex items-start gap-3 p-4 bg-slate-900/50 rounded-lg border border-slate-800"
        >
          <Info className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-500 leading-relaxed">
            All evaluation happens in your browser using local JavaScript. No password data is ever sent to a server, logged, or stored in any form.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default App;
