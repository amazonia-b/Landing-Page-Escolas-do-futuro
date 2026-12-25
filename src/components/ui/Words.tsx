"use client";
import { useSoftReducedMotion } from "@/lib/motion";
import { motion } from "framer-motion";

/** Título que sobe palavra por palavra, com máscara e leve desfoque. O texto completo fica no aria-label. */
export function Words({ text, className }: { text: string; className?: string }) {
  const reduce = useSoftReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", rotate: 4, filter: "blur(6px)" }}
            whileInView={{ y: 0, rotate: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.8, delay: i * 0.045, ease: [0.16, 1, 0.3, 1] }}
          >{w}&nbsp;</motion.span>
        </span>
      ))}
    </span>
  );
}
