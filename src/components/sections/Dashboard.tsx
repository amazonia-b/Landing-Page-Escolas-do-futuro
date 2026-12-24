"use client";
import { useId, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Section, Heading } from "@/components/ui/Section";
import { CountUp } from "@/components/ui/CountUp";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { DASH_FILTERS, ENEVA_GOAL, INDIRECT_AUDIENCE, METRICS, type DashView, type Metric } from "@/content/data";

const GROUPS = {
  educacao: { title: "Atividades educativas", icon: "book" },
  instalacao: { title: "Instalações e lançamentos", icon: "wrench" },
  ambiental: { title: "Indicadores ambientais · novembro de 2026", icon: "sprout" },
} as const;

const NOTE: Record<DashView, string> = {
  acumulado: "2026 é o primeiro ciclo de execução identificado nas fontes; por isso, Acumulado e 2026 coincidem. Não há resultados de 2025.",
  "2026": "2026 é o primeiro ciclo de execução identificado nas fontes. Não há resultados de 2025.",
  eneva: "Edição Eneva: instalações, lançamentos, formação e indicadores ambientais registrados pelo projeto.",
  novaera: "Edição Nova Era: apenas indicadores educacionais. Os resultados da Gramática Kambeba não se misturam aos de biodigestores.",
};

export function Dashboard({ metrics = METRICS }: { metrics?: Record<DashView, Metric[]> }) {
  const [view, setView] = useState<DashView>("acumulado");
  const uid = useId();
  const list = metrics[view];
  const groups = (Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((g) => ({ g, items: list.filter((m) => m.group === g) })).filter((x) => x.items.length);
  const showGoal = view === "eneva" || view === "acumulado" || view === "2026";
  const pct = (ENEVA_GOAL.installed / ENEVA_GOAL.goal) * 100;

  return (
    <Section id="impacto" tone="mint">
      <Heading eyebrow="Nosso impacto" title="Resultados que transformam o cotidiano escolar." lead="Números registrados pelo projeto, com a data de atualização de cada indicador. Use os filtros para ver cada recorte." />

      <div role="tablist" aria-label="Filtro do dashboard" className="mt-10 inline-flex flex-wrap gap-1 rounded-full bg-white p-1.5 shadow-card">
        <LayoutGroup id={uid}>
          {DASH_FILTERS.map((f) => (
            <button key={f.key} role="tab" aria-selected={view === f.key} onClick={() => setView(f.key)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${view === f.key ? "text-white" : "text-forest hover:bg-mint"}`}>
              {view === f.key && <motion.span layoutId="dashpill" className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{f.label}</span>
            </button>
          ))}
        </LayoutGroup>
      </div>

      <div role="tabpanel" aria-live="polite" className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div key={view} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
            <p className="mb-8 max-w-3xl rounded-2xl border border-forest/10 bg-white/70 px-5 py-4 text-sm text-muted"><strong className="text-forest">Leitura do recorte:</strong> {NOTE[view]}</p>

            {groups.map(({ g, items }) => (
              <div key={g} className="mb-10">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-forest-3"><Icon name={GROUPS[g].icon} size={18} />{GROUPS[g].title}</h3>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((m) => (
                    <li key={m.id} className={`group relative flex flex-col overflow-hidden rounded-3xl p-6 shadow-card transition hover:-translate-y-1 ${m.tone === "env" ? "bg-forest text-white" : "bg-white"}`}>
                      <p className={`font-display text-5xl font-extrabold leading-none ${m.tone === "env" ? "text-leaf" : "text-forest"}`}>
                        <CountUp value={m.value} decimals={m.decimals} />{m.unit && <span className="ml-1.5 text-2xl">{m.unit}</span>}
                      </p>
                      <p className={`mt-3 text-sm font-semibold leading-snug ${m.tone === "env" ? "text-white" : "text-ink"}`}>{m.label}</p>
                      {m.note && <p className={`mt-2 text-xs leading-relaxed ${m.tone === "env" ? "text-white/65" : "text-muted"}`}>{m.note}</p>}
                      <p className={`mt-auto pt-4 text-[11px] font-medium uppercase tracking-wider ${m.tone === "env" ? "text-leaf/80" : "text-forest-3/80"}`}>Atualizado em {m.updated}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {showGoal && (
              <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
                <div className="rounded-3xl bg-white p-7 shadow-card">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-forest">Edição Eneva: meta de {ENEVA_GOAL.goal} biodigestores</h3>
                    <p className="text-sm font-semibold text-forest-3">{ENEVA_GOAL.installed} instalados · {ENEVA_GOAL.remaining} a instalar</p>
                  </div>
                  <div className="mt-5 h-5 overflow-hidden rounded-full bg-mint-2" role="progressbar" aria-valuemin={0} aria-valuemax={ENEVA_GOAL.goal} aria-valuenow={ENEVA_GOAL.installed} aria-label="Biodigestores instalados em relação à meta da edição Eneva">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${pct}%` }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }} className="h-full rounded-full bg-gradient-to-r from-leaf to-leaf-2" />
                  </div>
                  <p className="mt-3 text-xs text-muted">A meta de 27 inclui os 9 já instalados em 2026 e os 18 restantes. Atualizado em {ENEVA_GOAL.updated}.</p>
                </div>
                <div className="rounded-3xl border border-dashed border-forest/30 bg-white/60 p-7">
                  <p className="font-display text-4xl font-extrabold text-forest"><CountUp value={INDIRECT_AUDIENCE.value} /></p>
                  <p className="mt-2 text-sm font-semibold text-ink">{INDIRECT_AUDIENCE.label}</p>
                  <p className="mt-2 text-xs text-muted">{INDIRECT_AUDIENCE.note}</p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <Reveal className="mt-4"><p className="text-xs text-muted">Participações em oficinas não são, necessariamente, pessoas únicas. Fonte: registros do projeto Escolas do Futuro.</p></Reveal>
    </Section>
  );
}
