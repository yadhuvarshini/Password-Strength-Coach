import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface PasswordInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function PasswordInput({ value, onChange }: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-2">
      <Label htmlFor="password-input" className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
        <Lock className="h-3.5 w-3.5 text-slate-500" />
        Enter a password to check
      </Label>
      <div className="relative">
        <Input
          id="password-input"
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pr-10 h-12 bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-600 focus-visible:ring-primary"
          placeholder="Type or paste a password…"
          data-testid="input-password"
          autoComplete="off"
          spellCheck={false}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent text-slate-500 hover:text-slate-200 transition-colors"
          onClick={() => setShowPassword((v) => !v)}
          data-testid="button-toggle-visibility"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </Button>
      </div>
      <p className="text-xs text-slate-500 leading-relaxed">
        Processed entirely in your browser — never stored, never transmitted.
      </p>
    </div>
  );
}
