import { Section, Heading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { EDITIONS } from "@/content/data";
import { brand } from "@/lib/media";

export function Editions() {
  return (
    <Section tone="white">
      <Heading eyebrow="Edições e parceiros" title="Diferentes parceiros. Um compromisso com a educação do futuro." lead="Realização Amazônia B e Instituto Ecoleta. Cada edição tem patrocinador, território e indicadores próprios." />
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {EDITIONS.map((e, i) => (
          <Reveal key={e.key} delay={i * 0.1}>
            <article className={`group flex h-full flex-col overflow-hidden rounded-[2rem] shadow-soft ${e.key === "eneva" ? "bg-forest text-white" : "bg-flame/20 text-ink ring-1 ring-flame/50"}`}>
              <div className="relative aspect-[16/9] overflow-hidden"><Photo src={e.photo} alt={e.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="transition duration-700 group-hover:scale-105" />
                <div className={`absolute inset-0 bg-gradient-to-t ${e.key === "eneva" ? "from-forest" : "from-black/50"} via-transparent to-transparent`} /></div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className={`text-xs font-bold uppercase tracking-[0.18em] ${e.key === "eneva" ? "text-leaf" : "text-forest-3"}`}>Patrocínio {e.sponsor}</p>
                <h3 className="mt-2 font-display text-3xl font-extrabold">{e.name}</h3>
                <p className={`mt-3 ${e.key === "eneva" ? "text-white/80" : "text-muted"}`}>{e.tagline}</p>
                <dl className="mt-6 grid gap-2 sm:grid-cols-3 sm:gap-3">
                  {e.stats.map((s) => <div key={s.l} className={`flex min-w-0 items-baseline gap-3 rounded-2xl px-4 py-3 sm:block sm:p-3 xl:p-4 ${e.key === "eneva" ? "bg-white/10" : "bg-white"}`}><dt className="sr-only">{s.l}</dt><dd className={`min-w-24 font-display text-2xl font-extrabold sm:min-w-0 ${e.key === "eneva" ? "text-leaf" : "text-forest"}`}>{s.v}</dd><dd className={`text-sm leading-snug sm:text-xs ${e.key === "eneva" ? "text-white/65" : "text-muted"}`}>{s.l}</dd></div>)}
                </dl>
                <p className={`mt-5 text-sm ${e.key === "eneva" ? "text-white/70" : "text-muted"}`}><strong>Municípios:</strong> {e.cities}</p>
                {"extra" in e && <p className="mt-3 rounded-xl bg-white px-4 py-3 text-sm text-forest">{e.extra}</p>}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12 rounded-3xl border border-forest/10 bg-cream p-4 sm:p-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={brand("regua-marcas.webp")} alt="Régua de marcas: Lei de Incentivo à Reciclagem; patrocínio Eneva; apoio Amazônia B e IEL; realização Instituto Ecoleta; Ministério do Meio Ambiente e Mudança do Clima; Governo do Brasil" width={1800} height={176} loading="lazy" className="h-auto w-full" />
      </Reveal>
    </Section>
  );
}
