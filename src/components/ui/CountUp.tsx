"use client";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

const fmt = (n: number, d: number) => new Intl.NumberFormat("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);

/** Número animado. O HTML inicial já traz o valor real (SEO, leitores de tela, sem JS). */
export function CountUp({ value, decimals = 0, className, duration = 1.6 }: { value: number; decimals?: number; className?: string; duration?: number }) {
  const text = useRef<HTMLSpanElement>(null);
  const box = useRef<HTMLSpanElement>(null);
  const inView = useInView(box, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = text.current;
    if (!el) return;
    if (reduce || !inView) { el.textContent = reduce || inView ? fmt(value, decimals) : fmt(0, decimals); return; }
    const c = animate(0, value, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => { el.textContent = fmt(v, decimals); }, onComplete: () => { el.textContent = fmt(value, decimals); } });
    return () => c.stop();
  }, [value, decimals, inView, reduce, duration]);

  return (
    <span ref={box} className={className} aria-label={fmt(value, decimals)}>
      <span ref={text} aria-hidden="true" suppressHydrationWarning>{fmt(value, decimals)}</span>
    </span>
  );
}
