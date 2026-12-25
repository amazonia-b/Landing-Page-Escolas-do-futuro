"use client";
import { useSoftReducedMotion } from "@/lib/motion";
import { motion } from "framer-motion";

export interface Piece { text: string; className?: string }

/** Texto "digitado" letra a letra, com cursor piscando que some ao terminar. Texto completo no aria-label. */
export function Typed({ pieces, delay = 0.3, speed = 0.032, className }: { pieces: Piece[]; delay?: number; speed?: number; className?: string }) {
  const reduce = useSoftReducedMotion();
  const full = pieces.map((p) => p.text).join("");
  if (reduce) return <span className={className}>{pieces.map((p, i) => <span key={i} className={p.className}>{p.text}</span>)}</span>;
  let n = 0;
  const total = full.length;
  return (
    <span className={className} aria-label={full}>
      {pieces.map((p, pi) => (
        <span key={pi} className={p.className} aria-hidden="true">
          {p.text.split("").map((c, ci) => (
            <motion.span key={ci} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + speed * n++, duration: 0.01 }}>{c}</motion.span>
          ))}
        </span>
      ))}
      <motion.span aria-hidden="true" className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] bg-flame align-baseline"
        initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0, 1, 0, 1, 0, 1, 0] }} transition={{ delay, duration: total * speed + 1.6, times: [0, 0.01, 0.5, 0.52, 0.8, 0.82, 0.9, 0.92, 1] }} />
    </span>
  );
}
