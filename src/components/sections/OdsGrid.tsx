"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ODS, ODS_ALL } from "@/content/data";
import { useSoftReducedMotion } from "@/lib/motion";

const OURS: number[] = ODS.map((o) => o.n);
const EVERY = ODS_ALL.map((_, i) => i + 1);

/** Ícones oficiais em português (ONU Brasil). Mostra os ODS do projeto; um clique abre os 17. */
export function OdsGrid() {
  const [open, setOpen] = useState(false);
  const reduce = useSoftReducedMotion();
  return (
    <div className="mt-12">
      <ul id="ods-lista" className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {(open ? EVERY : OURS).map((n) => (
          <motion.li layout={!reduce} key={n} initial={reduce ? false : { opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35, delay: open && !OURS.includes(n) ? n * 0.025 : 0 }}
            className={open ? "w-[calc(33.333%-0.4rem)] sm:w-[calc(16.666%-0.65rem)]" : "w-[calc(50%-0.25rem)] sm:w-[calc(20%-0.6rem)]"}>
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="ods-lista"
              className={`block w-full overflow-hidden rounded-2xl shadow-card transition hover:-translate-y-1 ${open && OURS.includes(n) ? "ring-4 ring-forest ring-offset-2" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/media/ods/ods-${n}.svg`} alt={`ODS ${n}: ${ODS_ALL[n - 1]}${open && OURS.includes(n) ? " (ligado ao projeto)" : ""}`} width={720} height={720} loading="lazy" className="h-auto w-full" />
            </button>
          </motion.li>
        ))}
      </ul>
      <div className="mt-6 text-center">
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="ods-lista" className="rounded-full border-2 border-forest/20 px-6 py-3 text-sm font-bold text-forest transition hover:bg-mint">
          {open ? "Mostrar só os ODS do projeto" : "Ver os 17 ODS"}
        </button>
        {open && <p className="mt-3 text-xs text-muted">Os ícones com contorno são os ligados ao projeto.</p>}
      </div>
    </div>
  );
}
