export interface EducationEntry {
  title: string;
  explanation: string;
}

export const educationMap: Record<string, EducationEntry> = {
  common_password: {
    title: "This password is widely known",
    explanation:
      "It appears in published lists of compromised or heavily reused passwords. Attackers always try these first in dictionary attacks — even if no breach has occurred, using a known password makes you an easy target.",
  },
  too_short: {
    title: "Length is your primary defence",
    explanation:
      "Every extra character multiplies the number of guesses an attacker needs to try. A 6-character password can be cracked in under a second; a 12-character one can take years with current hardware.",
  },
  very_low_variety: {
    title: "Repetition collapses security",
    explanation:
      "When a password uses only one or two distinct characters, the effective keyspace shrinks dramatically. Automated tools spot this pattern instantly.",
  },
  repeating_chars: {
    title: "Repeated characters are predictable",
    explanation:
      "Patterns like 'aaa' or '111' are among the first things brute-force tools check after common words. They add length on paper but almost no real entropy.",
  },
  common_sequences: {
    title: "Keyboard and number runs are well-known",
    explanation:
      "Sequences like '1234', 'abcd', or 'qwerty' are hardcoded into every password-cracking wordlist. They contribute essentially zero unpredictability.",
  },
  no_uppercase: {
    title: "Mixed case doubles your effective alphabet",
    explanation:
      "Adding uppercase letters expands the character set from 26 to 52, which significantly increases the number of possible combinations an attacker must test.",
  },
  no_digits: {
    title: "Digits expand the guessing space",
    explanation:
      "Mixing numbers into letters means attackers can no longer rely purely on dictionary words. Even a single digit in an unexpected position helps.",
  },
  no_lowercase: {
    title: "Lowercase letters form the foundation",
    explanation:
      "A password with only uppercase or only symbols is predictable in its own way. True randomness mixes all character types throughout.",
  },
  no_symbols: {
    title: "Special characters add the most entropy per character",
    explanation:
      "Symbols expand your available character set by 32+ characters (!, @, #, $, etc.), making each position dramatically harder to guess. Adding even one or two to an otherwise decent password can push it from Moderate to Strong.",
  },
  increase_length: {
    title: "Go longer",
    explanation:
      "Aim for 12 characters at minimum, 16+ for anything important. A 16-character password with mixed types is practically uncrackable with current technology.",
  },
  avoid_sequences: {
    title: "Randomise your structure",
    explanation:
      "Avoid any predictable patterns — numeric runs, keyboard rows, or dictionary words. True randomness (or a passphrase of unrelated words) is far more resilient.",
  },
  add_symbols: {
    title: "One symbol makes a big difference",
    explanation:
      "You don't need many — even replacing one letter with a symbol, or adding one at a non-obvious position, expands the keyspace substantially.",
  },
};
