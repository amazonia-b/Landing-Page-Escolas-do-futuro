"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Faz o conteúdo (foto) deslizar mais devagar que a rolagem, criando profundidade. Use dentro de um contêiner relative + overflow-hidden. */
export function Parallax({ children, amount = 9 }: { children: React.ReactNode; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  if (reduce) return <div className="absolute inset-0">{children}</div>;
  return (
    <div ref={ref} className="absolute inset-0">
      <motion.div style={{ y, scale: 1 + (amount / 100) * 2.2 }} className="absolute inset-0">{children}</motion.div>
    </div>
  );
}
