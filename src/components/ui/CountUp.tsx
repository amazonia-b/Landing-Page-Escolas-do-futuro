"use client";
import { useSoftReducedMotion } from "@/lib/motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const fmt = (n: number, d: number) => new Intl.NumberFormat("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** Odômetro: cada dígito é uma coluna que gira até o valor final (da direita para a esquerda). Recomeça sempre que volta à tela. Valor real em aria-label e texto oculto. */
export function CountUp({ value, decimals = 0, className, duration = 1.8 }: { value: number; decimals?: number; className?: string; duration?: number }) {
  const box = useRef<HTMLSpanElement>(null);
  const inView = useInView(box);
  const reduce = useSoftReducedMotion();
  const text = fmt(value, decimals);
  const chars = text.split("");
  const go = inView || reduce;
  return (
    <span ref={box} className={className} aria-label={text}>
      <span aria-hidden="true" className="inline-flex h-[1.05em] items-start overflow-hidden align-bottom leading-[1.05] [font-variant-numeric:tabular-nums]">
        {chars.map((c, i) => {
          if (!/\d/.test(c)) return <span key={i} className="inline-block">{c}</span>;
          const d = Number(c);
          const fromRight = chars.length - 1 - i;
          return (
            <span key={i} className="relative inline-block h-[1.05em] overflow-hidden">
              <span
                className="flex flex-col will-change-transform"
                style={{
                  transform: `translateY(${go ? -d * 1.05 : 0}em)`,
                  transition: reduce || !go ? "none" : `transform ${duration}s cubic-bezier(.16,1,.3,1) ${Math.min(fromRight, 6) * 0.07}s`,
                }}
              >
                {DIGITS.map((n) => <span key={n} className="block h-[1.05em]">{n}</span>)}
              </span>
              <span className="invisible block h-0">{d}</span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
