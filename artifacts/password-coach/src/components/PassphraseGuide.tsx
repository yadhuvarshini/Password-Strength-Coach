import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, BookOpen } from "lucide-react";

const EXAMPLES = [
  {
    phrase: "correct-horse-battery-staple",
    note: "4 random, unrelated words — easy to remember, hard to crack",
  },
  {
    phrase: "purple.cloud.seven.anchor",
    note: "Using dots instead of hyphens — equally effective",
  },
  {
    phrase: "Mango_River_Comet_12",
    note: "Mixed case + number appended — adds extra entropy",
  },
  {
    phrase: "loud!table?lantern&coffee",
    note: "Symbols between words — strong and memorable",
  },
];

export function PassphraseGuide() {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg border border-slate-800 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-slate-800/40 transition-colors"
        data-testid="button-passphrase-guide"
        aria-expanded={open}
      >
        <div className="flex items-center gap-2.5">
          <BookOpen className="h-4 w-4 text-primary shrink-0" />
          <span className="text-sm font-medium text-slate-300">What is a passphrase?</span>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="h-4 w-4 text-slate-500" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-1 space-y-4 border-t border-slate-800">
              <div className="space-y-2">
                <p className="text-sm text-slate-300 font-medium">Passphrase vs password</p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  A <strong className="text-slate-300">passphrase</strong> is a sequence of random, unrelated words
                  used as a password. Because it is long (20–30+ characters) but still human-readable, it achieves
                  both high security and memorability — something a typical mixed-character password cannot.
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  A 4-word passphrase chosen from a 7,000-word list has roughly 52 bits of entropy — comparable
                  to a truly random 9-character mixed-type password, but far easier to recall.
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Examples</p>
                <ul className="space-y-2">
                  {EXAMPLES.map(({ phrase, note }) => (
                    <li key={phrase} className="rounded-md bg-slate-900/70 border border-slate-800 px-3 py-2.5 space-y-1">
                      <code className="text-sm text-primary font-mono tracking-tight">{phrase}</code>
                      <p className="text-[11px] text-slate-500">{note}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-md bg-slate-800/50 border border-slate-700/50 px-3 py-2.5">
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong className="text-slate-300">Best practice:</strong> Choose words at random (not a sentence
                  or phrase you already know), separate them with a symbol or number, and use a unique passphrase
                  for every account.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
