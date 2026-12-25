"use client";
import { useSoftReducedMotion } from "@/lib/motion";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Section, Heading, ExtLink } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { Parallax } from "@/components/ui/Parallax";
import { Icon } from "@/components/ui/Icon";
import { BIO_STEPS, FABRICANTE_DOCS } from "@/content/data";

/** Esquema do ciclo: resíduos → biodigestão → duas saídas independentes (biogás e biofertilizante). */
function Scheme({ step }: { step: number }) {
  const on = (n: number) => step >= n;
  return (
    <svg viewBox="0 0 640 360" role="img" aria-label="Esquema: resíduos orgânicos entram no biodigestor; dele saem, de forma independente, biogás e biofertilizante" className="w-full">
      <defs>
        <linearGradient id="bag" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2a2f2c" /><stop offset="1" stopColor="#0f1512" /></linearGradient>
        <marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#5eba64" /></marker>
        <marker id="arf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#ffb224" /></marker>
      </defs>
      {/* entrada */}
      <g opacity={on(0) ? 1 : 0.35}>
        <rect x="14" y="120" width="120" height="90" rx="16" fill="#e8f4ea" />
        <text x="74" y="150" textAnchor="middle" fontSize="13" fontWeight="700" fill="#123828">Resíduos</text>
        <text x="74" y="168" textAnchor="middle" fontSize="13" fontWeight="700" fill="#123828">orgânicos</text>
        <text x="74" y="192" textAnchor="middle" fontSize="11" fill="#4b5f55">separados na cozinha</text>
        {[0, 1, 2].map((i) => <motion.circle key={i} cx={30 + i * 14} cy="105" r="6" fill="#8a5a2b" animate={{ y: on(0) ? [0, 14, 0] : 0 }} transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }} />)}
      </g>
      <path d="M138 165 H214" stroke="#5eba64" strokeWidth="3" strokeDasharray="6 6" markerEnd="url(#ar)" opacity={on(1) ? 1 : 0.2}>
        {on(1) && <animate attributeName="stroke-dashoffset" from="24" to="0" dur="1s" repeatCount="indefinite" />}
      </path>
      {/* biodigestor */}
      <g opacity={on(1) ? 1 : 0.35}>
        <rect x="218" y="95" width="200" height="150" rx="70" fill="url(#bag)" />
        <path d="M305 95 v-22 h28 v22" fill="#1a1f1c" stroke="#3a4640" strokeWidth="2" />
        <text x="318" y="160" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">Biodigestor</text>
        <text x="318" y="180" textAnchor="middle" fontSize="11" fill="#9fc9a9">sem oxigênio</text>
        {[0, 1, 2, 3, 4].map((i) => <motion.circle key={i} cx={262 + i * 24} cy={210} r="3.5" fill="#5eba64" animate={on(1) ? { y: [0, -22, 0], opacity: [0.3, 1, 0.3] } : {}} transition={{ repeat: Infinity, duration: 2.4, delay: i * 0.35 }} />)}
      </g>
      {/* saída biogás */}
      <path d="M368 95 C 400 40, 450 40, 500 50" stroke="#ffb224" strokeWidth="3" fill="none" strokeDasharray="6 6" markerEnd="url(#arf)" opacity={on(2) ? 1 : 0.2}>
        {on(2) && <animate attributeName="stroke-dashoffset" from="24" to="0" dur="1s" repeatCount="indefinite" />}
      </path>
      <g opacity={on(2) ? 1 : 0.3}>
        <rect x="504" y="14" width="128" height="86" rx="18" fill="#fff3d6" stroke="#ffb224" strokeWidth="2" />
        <g transform="translate(554 30) scale(1.4)" fill="#ffb224"><path d="M12 2c1 3.5-1.5 5-3 7.5-1.4 2.3-.6 4.5 1 5.5-.2-1.7.8-2.6 1.7-3.5C13.8 10.5 14 9 13.5 7.5c3 1.7 5.5 4.6 5.5 8A7 7 0 0 1 5 15.5C5 11 8.5 9 9 5c1.2.8 1.6 1.700 1.7 2.7C11.6 6 12 4 12 2Z" transform="scale(.8) translate(-2 -1)" /></g>
        <text x="568" y="84" textAnchor="middle" fontSize="13" fontWeight="800" fill="#123828">Biogás</text>
      </g>
      {/* saída biofertilizante */}
      <path d="M368 245 C 400 300, 450 310, 500 300" stroke="#5eba64" strokeWidth="3" fill="none" strokeDasharray="6 6" markerEnd="url(#ar)" opacity={on(3) ? 1 : 0.2}>
        {on(3) && <animate attributeName="stroke-dashoffset" from="24" to="0" dur="1s" repeatCount="indefinite" />}
      </path>
      <g opacity={on(3) ? 1 : 0.3}>
        <rect x="504" y="258" width="128" height="86" rx="18" fill="#e8f4ea" stroke="#3f9a4b" strokeWidth="2" />
        <path d="M568 280v34m0-20c0-9 7-14 17-14 0 9-7 14-17 14Zm0 8c0-7-5-11-13-11 0 7 5 11 13 11Z" fill="none" stroke="#3f9a4b" strokeWidth="2.5" strokeLinecap="round" />
        <text x="568" y="334" textAnchor="middle" fontSize="12" fontWeight="800" fill="#123828">Biofertilizante</text>
      </g>
      <text x="318" y="345" textAnchor="middle" fontSize="11" fill="#4b5f55">Duas saídas independentes</text>
    </svg>
  );
}

export function Biodigester() {
  const reduce = useSoftReducedMotion();
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (reduce || !auto) return;
    const t = setInterval(() => setStep((s) => (s + 1) % BIO_STEPS.length), 3200);
    return () => clearInterval(t);
  }, [reduce, auto]);

  return (
    <Section id="biodigestores" tone="white">
      <Heading eyebrow="Como funciona o biodigestor" title="O que antes era resíduo pode voltar ao ciclo como energia e nutriente." />

      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
        <Reveal className="rounded-[2rem] bg-mint p-5 shadow-card sm:p-8">
          <Scheme step={step} />
          <ol className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {BIO_STEPS.map((s, i) => (
              <li key={s.n}>
                <button type="button" onClick={() => { setAuto(false); setStep(i); }} aria-current={step === i ? "step" : undefined}
                  className={`w-full rounded-2xl px-3 py-3 text-left transition ${step === i ? "bg-forest text-white shadow-lg" : "bg-white text-forest hover:bg-mint-2"}`}>
                  <span className={`block text-xs font-bold ${step === i ? "text-leaf" : "text-forest-3"}`}>{s.n}</span>
                  <span className="block text-sm font-bold">{s.title}</span>
                  <span className={`block text-xs ${step === i ? "text-white/70" : "text-muted"}`}>{s.sub}</span>
                </button>
              </li>
            ))}
          </ol>
          <AnimatePresence mode="wait">
            <motion.p key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5 min-h-12 text-base leading-relaxed text-forest" aria-live="polite">{BIO_STEPS[step].text}</motion.p>
          </AnimatePresence>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl shadow-card"><Parallax amount={6}><Photo src="eneva/12" alt="Biodigestor instalado ao lado do reservatório de biofertilizante" fill sizes="(min-width:1024px) 40vw, 100vw" /></Parallax></div>
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-card"><Parallax amount={6}><Photo src="eneva/05" alt="Biodigestor HomeBiogas com funil de alimentação" fill sizes="25vw" /></Parallax></div>
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-card"><Parallax amount={6}><Photo src="eneva/08" alt="Torneira de saída do biofertilizante" fill sizes="25vw" /></Parallax></div>
          </div>
          <div className="mt-6 rounded-3xl bg-forest p-6 text-white">
            <p className="text-sm font-bold uppercase tracking-wider text-leaf">Modelo de referência: HomeBiogas 7.0</p>
            <p className="mt-2 leading-relaxed text-white/85">Capacidade nominal de até <strong>10 kg/dia</strong> de resíduos orgânicos, segundo a documentação do projeto. O funcionamento depende de ativação, alimentação adequada, manutenção e condições de operação.</p>
            <p className="mt-3 flex items-start gap-2 text-sm text-flame"><Icon name="shield" size={18} className="mt-0.5 shrink-0" /> Operação por adultos capacitados.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {FABRICANTE_DOCS.map((d) => <ExtLink key={d.href} href={d.href} className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold hover:bg-white hover:text-forest">{d.label} <Icon name="ext" size={13} /></ExtLink>)}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
