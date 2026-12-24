import { Section, Heading, ExtLink } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { Icon } from "@/components/ui/Icon";
import { GLOBAL_STATS } from "@/content/data";

export function GlobalContext() {
  return (
    <Section tone="forest" className="!py-20 sm:!py-28">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-leaf/15 blur-3xl" />
      <Heading dark eyebrow="Contexto global" title="O desafio é global. A transformação começa na escola." lead="Dados de referência de organismos internacionais. Os três primeiros são fatos observados em 2022; o último é uma meta para 2030." />
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {GLOBAL_STATS.map((s, i) => (
          <Reveal as="li" key={s.label} delay={i * 0.08}>
            <article className={`relative flex h-full flex-col rounded-3xl border p-7 ${s.kind === "meta" ? "border-dashed border-flame/70 bg-flame/10" : "border-white/15 bg-white/[0.06]"} backdrop-blur`}>
              <div className="mb-6 flex items-center justify-between">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${s.kind === "meta" ? "bg-flame text-forest" : "bg-leaf text-forest"}`}><Icon name={s.icon} /></span>
                <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${s.kind === "meta" ? "bg-flame text-forest" : "bg-white/15 text-white"}`}>{s.kind === "meta" ? "Meta 2030" : "Dado observado"}</span>
              </div>
              <p className="font-display text-5xl font-extrabold leading-none text-white">
                <CountUp value={s.value} decimals={s.decimals} />
                {s.valueTo && <>–<CountUp value={s.valueTo} decimals={0} /></>}
                <span className="text-3xl text-leaf">{s.suffix}</span>
              </p>
              <p className="mt-4 flex-1 text-base leading-snug text-white/85">{s.label}</p>
              <ExtLink href={s.href} className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-leaf hover:underline">
                Fonte: {s.source} <Icon name="ext" size={13} />
              </ExtLink>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
