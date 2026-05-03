import { isCommonPassword } from "@/data/commonPasswords";

export type StrengthLabel = "Weak" | "Moderate" | "Strong" | "Very Strong";
export type Severity = "high" | "medium" | "low";

export interface FeedbackItem {
  key: string;
  text: string;
  severity: Severity;
}

export interface StrengthResult {
  score: number;
  label: StrengthLabel;
  isCommonPassword: boolean;
  strengths: FeedbackItem[];
  weaknesses: FeedbackItem[];
  suggestions: FeedbackItem[];
}

const SEVERITY_ORDER: Record<Severity, number> = { high: 0, medium: 1, low: 2 };

function sortBySeverity(items: FeedbackItem[]): FeedbackItem[] {
  return [...items].sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]);
}

const SEQUENCES = [
  "0123","1234","2345","3456","4567","5678","6789",
  "abcd","bcde","cdef","defg","efgh","fghi","ghij","hijk","ijkl","jklm",
  "klmn","lmno","mnop","nopq","opqr","pqrs","qrst","rstu","stuv","tuvw",
  "uvwx","vwxy","wxyz","qwerty","asdfgh","zxcvbn",
];

const EMPTY_RESULT: StrengthResult = {
  score: 0,
  label: "Weak",
  isCommonPassword: false,
  strengths: [],
  weaknesses: [],
  suggestions: [],
};

export function evaluatePasswordStrength(password: unknown): StrengthResult {
  // Defensive: handle non-string or empty input
  if (typeof password !== "string" || password.length === 0) return EMPTY_RESULT;

  // All-whitespace passwords are trivially weak
  if (password.trim().length === 0) return EMPTY_RESULT;

  const strengths: FeedbackItem[] = [];
  const weaknesses: FeedbackItem[] = [];
  const suggestions: FeedbackItem[] = [];

  // Use Unicode-aware spread to correctly count grapheme clusters (handles emoji, multi-byte chars)
  const chars = [...password];
  const visualLength = chars.length;

  // Cap at 256 visual chars for performance; re-join for pattern matching
  const cappedChars = chars.slice(0, 256);
  const capped = cappedChars.join("");
  const length = cappedChars.length;

  let score = 0;

  // --- Common password check ---
  const isCommon = isCommonPassword(capped);
  if (isCommon) {
    score -= 40;
    weaknesses.push({
      key: "common_password",
      text: "This is a commonly used or compromised password",
      severity: "high",
    });
  }

  // --- Length (based on visual character count, not bytes) ---
  if (length >= 16) {
    score += 30;
    strengths.push({ key: "excellent_length", text: "Excellent length (16+ characters)", severity: "low" });
  } else if (length >= 12) {
    score += 22;
    strengths.push({ key: "good_length", text: "Good length (12+ characters)", severity: "low" });
  } else if (length >= 8) {
    score += 10;
    suggestions.push({ key: "increase_length", text: "Try 12 or more characters for better security", severity: "medium" });
  } else {
    score -= 10;
    weaknesses.push({ key: "too_short", text: "Too short — use at least 8 characters", severity: "high" });
    suggestions.push({ key: "increase_length", text: "Aim for 12 or more characters", severity: "medium" });
  }

  // --- Truncation notice (visual only, no score impact) ---
  if (visualLength > 256) {
    suggestions.push({
      key: "truncated",
      text: `Only the first 256 characters were analysed (input has ${visualLength})`,
      severity: "low",
    });
  }

  // --- Character variety ---
  const hasLower = /[a-z]/.test(capped);
  const hasUpper = /[A-Z]/.test(capped);
  const hasDigit = /[0-9]/.test(capped);
  // Symbols: anything that isn't plain ASCII letter or digit
  const hasSymbol = /[^a-zA-Z0-9]/.test(capped);

  if (hasLower) {
    score += 8;
    strengths.push({ key: "has_lowercase", text: "Contains lowercase letters", severity: "low" });
  } else {
    weaknesses.push({ key: "no_lowercase", text: "No lowercase letters", severity: "low" });
  }

  if (hasUpper) {
    score += 12;
    strengths.push({ key: "has_uppercase", text: "Contains uppercase letters", severity: "low" });
  } else {
    weaknesses.push({ key: "no_uppercase", text: "No uppercase letters", severity: "medium" });
  }

  if (hasDigit) {
    score += 12;
    strengths.push({ key: "has_digits", text: "Contains numbers", severity: "low" });
  } else {
    weaknesses.push({ key: "no_digits", text: "No numbers", severity: "medium" });
  }

  if (hasSymbol) {
    score += 18;
    strengths.push({ key: "has_symbols", text: "Contains special characters", severity: "low" });
  } else {
    suggestions.push({ key: "add_symbols", text: "Add special characters (e.g. !@#$%^&*) for a big boost", severity: "low" });
  }

  // --- Variety bonus ---
  const varietyCount = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;
  if (varietyCount === 4) score += 8;
  else if (varietyCount === 3) score += 4;

  // --- Entropy approximation ---
  let charsetSize = 0;
  if (hasLower) charsetSize += 26;
  if (hasUpper) charsetSize += 26;
  if (hasDigit) charsetSize += 10;
  if (hasSymbol) charsetSize += 32;

  const entropy = length * Math.log2(Math.max(charsetSize, 1));
  if (entropy >= 70) {
    score += 6;
    strengths.push({ key: "high_entropy", text: "High estimated entropy", severity: "low" });
  } else if (entropy >= 50) {
    score += 3;
  }

  // --- Repeating characters (only one char type) ---
  if (/(.)\1{2,}/.test(capped)) {
    score -= 15;
    weaknesses.push({
      key: "repeating_chars",
      text: "Contains repeated characters (e.g. aaa, 111)",
      severity: "medium",
    });
  }

  // --- Common sequences ---
  const lower = capped.toLowerCase();
  let hasSeq = false;
  for (const seq of SEQUENCES) {
    if (lower.includes(seq)) { hasSeq = true; break; }
  }
  if (hasSeq) {
    score -= 15;
    weaknesses.push({
      key: "common_sequences",
      text: "Contains common sequences (e.g. 1234, abcd, qwerty)",
      severity: "medium",
    });
    suggestions.push({ key: "avoid_sequences", text: "Avoid keyboard patterns and numeric runs", severity: "medium" });
  }

  // --- Very low character variety (dedup-safe using Set on spread chars) ---
  const uniqueChars = new Set(cappedChars).size;
  if (uniqueChars <= 2) {
    score -= 10;
    weaknesses.push({ key: "very_low_variety", text: "Very low character variety", severity: "high" });
  }

  score = Math.max(0, Math.min(100, score));

  let label: StrengthLabel = "Weak";
  if (score >= 80) label = "Very Strong";
  else if (score >= 58) label = "Strong";
  else if (score >= 38) label = "Moderate";

  return {
    score,
    label,
    isCommonPassword: isCommon,
    strengths,
    weaknesses: sortBySeverity(weaknesses),
    suggestions,
  };
}
