"use client";
import { useSoftReducedMotion } from "@/lib/motion";
import { motion, type Variants } from "framer-motion";

/** Entrada suave ao rolar. Respeita prefers-reduced-motion. */
export function Reveal({
  children, delay = 0, y = 28, className, as = "div", x = 0,
}: { children: React.ReactNode; delay?: number; y?: number; x?: number; className?: string; as?: "div" | "li" | "article" | "section" }) {
  const reduce = useSoftReducedMotion();
  const M = motion[as] as typeof motion.div;
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </M>
  );
}

export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
export const rise: Variants = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } };
