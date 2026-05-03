export type StrengthLabel = "Weak" | "Moderate" | "Strong" | "Very Strong";

export interface StrengthResult {
  score: number;
  label: StrengthLabel;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

const SEQUENCES = [
  "0123","1234","2345","3456","4567","5678","6789",
  "abcd","bcde","cdef","defg","efgh","fghi","ghij","hijk","ijkl","jklm",
  "klmn","lmno","mnop","nopq","opqr","pqrs","qrst","rstu","stuv","tuvw",
  "uvwx","vwxy","wxyz","qwerty","asdfgh","zxcvbn",
];

export function evaluatePasswordStrength(password: string): StrengthResult {
  if (!password) {
    return { score: 0, label: "Weak", strengths: [], weaknesses: [], suggestions: [] };
  }

  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const suggestions: string[] = [];

  const capped = password.slice(0, 256);
  const length = capped.length;
  let score = 0;

  // --- Length ---
  if (length >= 16) {
    score += 30;
    strengths.push("Excellent length (16+ characters)");
  } else if (length >= 12) {
    score += 22;
    strengths.push("Good length (12+ characters)");
  } else if (length >= 8) {
    score += 10;
    suggestions.push("Try using 12 or more characters for better security");
  } else {
    score -= 10;
    weaknesses.push("Too short — use at least 8 characters");
    suggestions.push("Aim for 12 or more characters");
  }

  // --- Character variety ---
  const hasLower = /[a-z]/.test(capped);
  const hasUpper = /[A-Z]/.test(capped);
  const hasDigit = /[0-9]/.test(capped);
  const hasSymbol = /[^a-zA-Z0-9]/.test(capped);

  if (hasLower) {
    score += 8;
    strengths.push("Contains lowercase letters");
  } else {
    weaknesses.push("No lowercase letters");
  }

  if (hasUpper) {
    score += 12;
    strengths.push("Contains uppercase letters");
  } else {
    weaknesses.push("No uppercase letters");
  }

  if (hasDigit) {
    score += 12;
    strengths.push("Contains numbers");
  } else {
    weaknesses.push("No numbers");
  }

  if (hasSymbol) {
    score += 18;
    strengths.push("Contains special characters");
  } else {
    suggestions.push("Add special characters (e.g. !@#$%^&*) for a significant boost");
  }

  // --- Variety bonus ---
  const varietyCount = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;
  if (varietyCount === 4) {
    score += 8;
  } else if (varietyCount === 3) {
    score += 4;
  }

  // --- Entropy approximation ---
  let charsetSize = 0;
  if (hasLower) charsetSize += 26;
  if (hasUpper) charsetSize += 26;
  if (hasDigit) charsetSize += 10;
  if (hasSymbol) charsetSize += 32;

  const entropy = length * Math.log2(Math.max(charsetSize, 1));
  if (entropy >= 70) {
    score += 6;
    strengths.push("High estimated entropy");
  } else if (entropy >= 50) {
    score += 3;
  }

  // --- Pattern penalties ---
  if (/(.)\1{2,}/.test(capped)) {
    score -= 15;
    weaknesses.push("Contains repeated characters (e.g. aaa, 111)");
  }

  const lower = capped.toLowerCase();
  let hasSeq = false;
  for (const seq of SEQUENCES) {
    if (lower.includes(seq)) {
      hasSeq = true;
      break;
    }
  }
  if (hasSeq) {
    score -= 15;
    weaknesses.push("Contains common sequences (e.g. 1234, abcd, qwerty)");
    suggestions.push("Avoid keyboard patterns and numeric runs");
  }

  // --- Only one unique character ---
  const uniqueChars = new Set(capped).size;
  if (uniqueChars <= 2) {
    score -= 10;
    weaknesses.push("Very low character variety");
  }

  score = Math.max(0, Math.min(100, score));

  let label: StrengthLabel = "Weak";
  if (score >= 80) label = "Very Strong";
  else if (score >= 58) label = "Strong";
  else if (score >= 38) label = "Moderate";

  return { score, label, strengths, weaknesses, suggestions };
}
