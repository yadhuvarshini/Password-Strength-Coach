import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Info } from "lucide-react";
import { PasswordInput } from "@/components/PasswordInput";
import { StrengthMeter } from "@/components/StrengthMeter";
import { evaluatePasswordStrength } from "@/utils/strengthEvaluator";
import { Card, CardContent } from "@/components/ui/card";

function App() {
  const [password, setPassword] = useState("");
  const strengthResult = useMemo(() => evaluatePasswordStrength(password), [password]);

  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center p-4 bg-background">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md space-y-6"
      >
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
          <CardContent className="p-6 space-y-6">
            <PasswordInput value={password} onChange={setPassword} />
            <StrengthMeter score={strengthResult.score} label={strengthResult.label} />
            
            <div className="pt-2">
              <AnimatePresence mode="popLayout">
                {strengthResult.feedback.length > 0 && (
                  <motion.ul 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2"
                  >
                    {strengthResult.feedback.map((item, index) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start text-sm text-slate-400"
                      >
                        <span className="mr-2 mt-1 w-1.5 h-1.5 rounded-full bg-slate-600 shrink-0" />
                        {item}
                      </motion.li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-start gap-3 p-4 bg-slate-900/50 rounded-lg border border-slate-800">
          <Info className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-400 leading-relaxed">
            Your password is evaluated locally in your browser. Nothing is stored or transmitted.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default App;
