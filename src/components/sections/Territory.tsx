"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { RegionMap } from "./RegionMap";
import { Section, Heading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CITIES, TIMELINE, type CityKey } from "@/content/data";

export function Territory() {
  const [sel, setSel] = useState<CityKey>("manaus");
  return (
    <Section tone="cream">
      <Heading eyebrow="Nossa trajetória e território" title="Da capital ao interior, a inovação ganha novos territórios." lead="Em 2026, o projeto começou em Manaus e chegou a três municípios do interior do Amazonas. Selecione um município." />

      <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
        <Reveal className="min-w-0">
          <RegionMap sel={sel} onSelect={setSel} />
        </Reveal>

        <div>
          <div role="tablist" aria-label="Municípios" className="flex flex-wrap gap-2">
            {CITIES.map((c) => (
              <button key={c.key} role="tab" aria-selected={sel === c.key} onClick={() => setSel(c.key)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${sel === c.key ? "bg-forest text-white" : "bg-white text-forest shadow-card hover:bg-mint"}`}>{c.name}</button>
            ))}
          </div>
          <motion.div key={sel} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} role="tabpanel" className="mt-5 rounded-3xl bg-white p-6 shadow-card">
            <h3 className="font-display text-2xl font-bold text-forest">{CITIES.find((c) => c.key === sel)!.name}</h3>
            <p className="mt-3 leading-relaxed text-muted">{CITIES.find((c) => c.key === sel)!.text}</p>
          </motion.div>
        </div>
      </div>

      <ol className="mt-16 grid gap-5 md:grid-cols-3">
        {TIMELINE.map((t, i) => (
          <Reveal as="li" key={t.title} delay={i * 0.1}>
            <div className={`h-full rounded-3xl p-7 ${t.status === "planejado" ? "border-2 border-dashed border-flame bg-flame/10" : "bg-white shadow-card"}`}>
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl font-extrabold text-forest">{t.year}</span>
                <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${t.status === "planejado" ? "bg-flame text-forest" : "bg-leaf/30 text-forest-2"}`}>{t.status === "planejado" ? "Planejado" : "Registrado"}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-forest">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
