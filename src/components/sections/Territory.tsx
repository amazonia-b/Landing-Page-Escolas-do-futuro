"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Section, Heading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CITIES, TIMELINE, type CityKey } from "@/content/data";
import { AMAZONAS_PATH, AMAZONAS_VIEWBOX, CITY_POINTS, MUNICIPALITY_PATHS } from "@/content/amazonas-map";

const INSET = { x: 730, y: 236, w: 222, h: 121 };
const LABEL: Record<CityKey, { dx: number; dy: number; anchor: "start" | "end" | "middle" }> = {
  manaus: { dx: -4, dy: 9, anchor: "end" },
  rioPretoDaEva: { dx: -3, dy: -5, anchor: "end" },
  itapiranga: { dx: 4, dy: -4, anchor: "start" },
  silves: { dx: -3, dy: 8, anchor: "end" },
};

export function Territory() {
  const [sel, setSel] = useState<CityKey>("manaus");
  return (
    <Section tone="cream">
      <Heading eyebrow="Nossa trajetória e território" title="Da capital ao interior, a inovação ganha novos territórios." lead="Em 2026, o projeto começou em Manaus e chegou a três municípios do interior do Amazonas. Selecione um município." />

      <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-forest p-4 shadow-soft sm:p-6">
          <div className="grid gap-4 sm:grid-cols-[0.8fr_1.2fr]">
            <figure>
              <svg viewBox={AMAZONAS_VIEWBOX} role="img" aria-label="Mapa do estado do Amazonas com a região dos municípios atendidos em destaque" className="w-full">
                <path d={AMAZONAS_PATH} fill="#1f5a40" stroke="#5eba64" strokeWidth="1.2" strokeLinejoin="round" />
                <rect x={INSET.x} y={INSET.y} width={INSET.w} height={INSET.h} rx="6" fill="none" stroke="#ffb224" strokeWidth="3" strokeDasharray="8 6" />
                {(Object.keys(CITY_POINTS) as CityKey[]).map((k) => <circle key={k} cx={CITY_POINTS[k].x} cy={CITY_POINTS[k].y} r="5" fill="#ffb224" />)}
              </svg>
              <figcaption className="mt-2 text-xs text-white/60">Amazonas · malha territorial do IBGE</figcaption>
            </figure>
            <figure>
              <svg viewBox={`${INSET.x} ${INSET.y} ${INSET.w} ${INSET.h}`} role="group" aria-label="Detalhe ampliado dos quatro municípios" className="w-full rounded-2xl bg-forest-2/60">
                <path d={AMAZONAS_PATH} fill="#1b4d36" />
                {(Object.keys(MUNICIPALITY_PATHS) as CityKey[]).map((k) => (
                  <motion.path key={k} d={MUNICIPALITY_PATHS[k]} onClick={() => setSel(k)} animate={{ fill: sel === k ? "#5eba64" : "#2f7a55" }} transition={{ duration: 0.4 }}
                    stroke="#0f2f21" strokeWidth="0.8" strokeLinejoin="round" className="cursor-pointer" />
                ))}
                {(Object.keys(CITY_POINTS) as CityKey[]).filter((k) => k !== "manaus").map((k) => {
                  const a = CITY_POINTS.manaus, b = CITY_POINTS[k];
                  const d = `M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${Math.min(a.y, b.y) - 22} ${b.x} ${b.y}`;
                  return (
                    <g key={"r" + k} pointerEvents="none">
                      <motion.path d={d} fill="none" stroke="#ffb224" strokeWidth="0.9" strokeDasharray="2.5 2.5" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.5, ease: "easeInOut" }} />
                      <circle r="1.6" fill="#fff"><animateMotion dur="3.2s" repeatCount="indefinite" path={d} /></circle>
                    </g>
                  );
                })}
                {(Object.keys(CITY_POINTS) as CityKey[]).map((k) => {
                  const p = CITY_POINTS[k]; const l = LABEL[k]; const on = sel === k;
                  const name = CITIES.find((c) => c.key === k)!.name;
                  return (
                    <g key={k} onClick={() => setSel(k)} className="cursor-pointer">
                      {on && <circle cx={p.x} cy={p.y} r="3" fill="none" stroke="#ffb224" strokeWidth="0.8"><animate attributeName="r" from="2.5" to="9" dur="1.6s" repeatCount="indefinite" /><animate attributeName="opacity" from="1" to="0" dur="1.6s" repeatCount="indefinite" /></circle>}
                      <circle cx={p.x} cy={p.y} r={on ? 2.6 : 2} fill="#ffb224" stroke="#0f2f21" strokeWidth="0.7" />
                      <text x={p.x + l.dx} y={p.y + l.dy} textAnchor={l.anchor} fontSize="5.6" fontWeight={on ? 800 : 600} fill="#fff" paintOrder="stroke" stroke="#0f2f21" strokeWidth="1.4">{name}</text>
                    </g>
                  );
                })}
              </svg>
              <figcaption className="mt-2 text-xs text-white/60">Detalhe ampliado · municípios atendidos</figcaption>
            </figure>
          </div>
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
