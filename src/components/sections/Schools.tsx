import { Section, Heading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { Tilt } from "@/components/ui/Tilt";
import { Parallax } from "@/components/ui/Parallax";
import { Icon } from "@/components/ui/Icon";
import { CountUp } from "@/components/ui/CountUp";
import { SCHOOLS } from "@/content/data";

export function Schools() {
  return (
    <Section id="escolas" tone="mint">
      <Heading eyebrow="Escolas participantes" title="Conheça as escolas que fazem parte dessa transformação." lead="Cinco escolas da edição Eneva, apresentadas como exemplos das atividades registradas. O total de nove instalações permanece no dashboard de impacto." />
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {SCHOOLS.map((s, i) => (
          <Reveal as="li" key={s.name} delay={(i % 3) * 0.08} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
            <Tilt><article className="group relative h-full overflow-hidden rounded-3xl bg-forest text-white shadow-card">
              <div className={`relative overflow-hidden ${i < 2 ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                <Parallax><Photo src={s.photo} alt={s.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="transition duration-700 group-hover:scale-105" /></Parallax>
                <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/20 to-transparent" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-forest backdrop-blur"><Icon name="pin" size={14} />{s.city}</span>
              </div>
              <div className="flex items-end justify-between gap-4 p-6">
                <h3 className="text-lg font-bold leading-snug">{s.name}</h3>
                <p className="shrink-0 text-right"><span className="block font-display text-3xl font-extrabold text-leaf"><CountUp value={s.people} /></span><span className="text-[11px] uppercase tracking-wider text-white/60">participações</span></p>
              </div>
            </article></Tilt>
          </Reveal>
        ))}
      </ul>
      <Reveal className="mt-8 rounded-3xl bg-white p-6 shadow-card"><p className="text-base text-ink"><strong className="text-forest">Nova Era:</strong> 426 participações em oficinas em Manaus. <span className="text-muted">As fotos são registros do município ou da escola indicada; nenhuma delas atribui status operacional individual.</span></p></Reveal>
    </Section>
  );
}
