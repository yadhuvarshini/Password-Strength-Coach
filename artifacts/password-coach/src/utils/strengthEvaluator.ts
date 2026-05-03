export type StrengthLabel = "Weak" | "Moderate" | "Strong" | "Very Strong";

export interface StrengthResult {
  score: number;
  label: StrengthLabel;
  feedback: string[];
}

export function evaluatePasswordStrength(password: string): StrengthResult {
  if (!password) {
    return { score: 0, label: "Weak", feedback: [] };
  }

  let score = 0;
  const feedback: string[] = [];

  const length = password.length;
  
  if (length < 8) {
    feedback.push("Password is too short. Aim for at least 12 characters.");
  } else if (length >= 12) {
    score += 25;
    feedback.push("Good length.");
  } else {
    score += 10;
  }

  let charsetDiversity = 0;
  if (/[a-z]/.test(password)) {
    charsetDiversity++;
    score += 10;
  } else {
    feedback.push("Add lowercase letters.");
  }

  if (/[A-Z]/.test(password)) {
    charsetDiversity++;
    score += 15;
  } else {
    feedback.push("Add uppercase letters.");
  }

  if (/[0-9]/.test(password)) {
    charsetDiversity++;
    score += 15;
  } else {
    feedback.push("Add numbers.");
  }

  if (/[^a-zA-Z0-9]/.test(password)) {
    charsetDiversity++;
    score += 25;
  } else {
    feedback.push("Add special characters (e.g., !@#$%).");
  }

  const entropy = length * charsetDiversity;
  if (entropy > 40) {
    score += 10;
  }

  if (/(.)\1\1/.test(password)) {
    score -= 15;
    feedback.push("Avoid repeating characters.");
  }

  const sequences = ["123", "234", "345", "456", "567", "678", "789", "890", "abc", "bcd", "cde", "def", "efg", "fgh", "ghi", "hij", "ijk", "jkl", "klm", "lmn", "mno", "nop", "opq", "pqr", "qrs", "rst", "stu", "tuv", "uvw", "vwx", "wxy", "xyz", "qwerty", "asdf"];
  for (const seq of sequences) {
    if (password.toLowerCase().includes(seq)) {
      score -= 15;
      feedback.push("Avoid common sequences.");
      break;
    }
  }

  score = Math.max(0, Math.min(100, score));

  let label: StrengthLabel = "Weak";
  if (score >= 80) {
    label = "Very Strong";
  } else if (score >= 60) {
    label = "Strong";
  } else if (score >= 40) {
    label = "Moderate";
  }

  return { score, label, feedback };
}
