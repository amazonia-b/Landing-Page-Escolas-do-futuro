import { Section, Heading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { JOURNEY } from "@/content/data";

export function About() {
  return (
    <Section tone="white">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-end">
        <Heading eyebrow="Sobre o projeto" title="Educar para transformar. Transformar para desenvolver." />
        <Reveal delay={0.1}><p className="text-lg leading-relaxed text-muted">Uma iniciativa que integra instalação de biodigestores, formação das equipes escolares, experiências pedagógicas e acompanhamento pós-implantação. As escolas tornam-se espaços de aprendizagem prática sobre gestão de resíduos, ciência, energia e biodiversidade.</p></Reveal>
      </div>

      <ol className="relative mt-16 grid gap-5 lg:grid-cols-5">
        <span aria-hidden className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-leaf via-flame to-leaf lg:block" />
        {JOURNEY.map((s, i) => (
          <Reveal as="li" key={s.n} delay={i * 0.08} className="relative">
            <div className="relative z-10 mb-5 grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full border-4 border-white bg-forest font-display text-xl font-bold text-leaf shadow-lg">{s.n}</div>
            <h3 className="text-lg font-bold text-forest">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
          </Reveal>
        ))}
      </ol>

      <div className="mt-16 grid gap-4 sm:grid-cols-3">
        {[["eneva/05", "Infraestrutura: biodigestor instalado na escola"], ["eneva/25", "Educação: estudantes e facilitador do projeto"], ["eneva/13", "Acompanhamento: técnico em montagem das conexões"]].map(([src, alt], i) => (
          <Reveal key={src} delay={i * 0.1}><div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card"><Photo src={src} alt={alt} fill sizes="(min-width:640px) 33vw, 100vw" className="transition duration-700 hover:scale-105" /></div></Reveal>
        ))}
      </div>
      <p className="mt-6 max-w-3xl text-sm text-muted">Nem toda escola participante de oficinas é uma unidade com biodigestor: instalações, lançamentos e atividades educativas são indicadores distintos.</p>
    </Section>
  );
}
