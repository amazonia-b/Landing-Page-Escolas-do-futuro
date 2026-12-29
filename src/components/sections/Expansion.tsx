"use client";
import { motion } from "framer-motion";
import { Section, Heading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { Icon } from "@/components/ui/Icon";
import { EXPANSION_2027, EXPANSION_BLOCKS, VISION_2030 } from "@/content/data";

const TOTAL = EXPANSION_2027.reduce((a, b) => a + (b.schools ?? 0), 0);

export function Expansion() {
  const max = Math.max(...EXPANSION_2027.map((e) => e.schools ?? 0));
  const pct = (VISION_2030.biodigesters.current / VISION_2030.biodigesters.goal) * 100;
  return (
    <>
      <Section id="expansao" tone="sand">
        <Heading eyebrow="Expansão 2027" title="Mais escolas. Mais conhecimento. Mais oportunidades de transformação." lead="A proposta de 2027 amplia o acesso à educação sustentável, à implantação de tecnologias ambientais e ao acompanhamento das comunidades escolares. A programação será construída em diálogo com redes de ensino e empresas parceiras." />
        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="rounded-[2rem] bg-white p-8 shadow-card">
            <div className="flex items-end justify-between gap-4"><h3 className="font-display text-2xl font-bold text-forest">Planejamento por edição</h3><p className="text-right"><span className="block font-display text-5xl font-extrabold text-forest"><CountUp value={TOTAL} /></span><span className="text-xs font-semibold uppercase tracking-wider text-forest-3">escolas previstas</span></p></div>
            <ul className="mt-8 space-y-4">
              {EXPANSION_2027.map((e, i) => (
                <li key={e.name}>
                  <div className="mb-1.5 flex justify-between text-sm font-semibold text-forest"><span>{e.name}</span><span className={e.schools ? "" : "text-muted"}>{e.schools ? `${e.schools} ${e.schools === 1 ? "escola" : "escolas"}` : "a definir"}</span></div>
                  <div className="h-3.5 overflow-hidden rounded-full bg-mint-2"><motion.div initial={{ width: 0 }} whileInView={{ width: `${((e.schools ?? 0) / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }} className={`hatch h-full rounded-full ${e.schools ? "border border-flame" : ""}`} /></div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-muted">Planejamento: os nomes das edições indicam interesse e organização futura; não representam patrocínio realizado. A meta de 27 biodigestores da edição Eneva inclui os 9 já instalados em 2026 e os 18 restantes. Quantitativos de escolas e de equipamentos são indicadores distintos.</p>
          </Reveal>
          <ul className="grid gap-4">
            {EXPANSION_BLOCKS.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 0.1}>
                <div className="flex gap-5 rounded-3xl bg-forest p-6 text-white shadow-card"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-leaf text-forest"><Icon name={b.icon} size={26} /></span><div><h3 className="text-xl font-bold">{b.title}</h3><p className="mt-1 text-white/75">{b.text}</p></div></div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="forest">
        <Heading dark eyebrow="Visão 2030" title="Uma rede de escolas que transforma o futuro." lead="Metas e potencial teórico. Nada nesta seção é resultado realizado, exceto o que está marcado como registrado." />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          <Reveal className="rounded-3xl bg-white/[0.07] p-8 ring-1 ring-white/15">
            <p className="font-display text-7xl font-extrabold text-leaf"><CountUp value={VISION_2030.biodigesters.goal} /></p>
            <p className="mt-2 text-lg font-bold">biodigestores a implementar</p><p className="mt-1 text-sm text-white/65">Meta de infraestrutura.</p>
            <div className="mt-6"><div className="flex justify-between text-xs font-semibold text-white/75"><span>Registrado em 2026: {VISION_2030.biodigesters.current}</span><span>Meta: {VISION_2030.biodigesters.goal}</span></div>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/15"><motion.div initial={{ width: 0 }} whileInView={{ width: `${pct}%` }} viewport={{ once: true }} transition={{ duration: 1.2 }} className="h-full rounded-full bg-leaf" /></div></div>
          </Reveal>
          <Reveal delay={0.1} className="overflow-hidden rounded-3xl border-2 border-dashed border-flame bg-[#fff6e0] p-8 text-forest">
            <div aria-hidden="true" className="hatch -mx-8 -mt-8 mb-6 h-3" />
            <span className="rounded-full bg-forest px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-flame">Potencial teórico · não realizado</span>
            <p className="mt-4 font-display text-7xl font-extrabold"><CountUp value={VISION_2030.tons} /><span className="text-3xl"> t/ano</span></p>
            <p className="mt-2 text-lg font-bold">em capacidade plena</p>
            <p className="mt-2 text-sm font-medium">200 × 10 kg/dia × 250 dias de operação plena. Não representa volume efetivamente tratado.</p>
          </Reveal>
          <Reveal delay={0.2} className="rounded-3xl bg-white/[0.07] p-8 ring-1 ring-white/15">
            <p className="font-display text-7xl font-extrabold text-leaf"><CountUp value={90} /> mil</p>
            <p className="mt-2 text-lg font-bold">pessoas até 2030</p><p className="mt-1 text-sm text-white/65">Meta compartilhada do eixo Cultura Sustentável e Educação para o Futuro (Guardiões + Escolas do Futuro).</p>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
