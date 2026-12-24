import { Section, Heading, ExtLink } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { LAB_CARDS, EDU_TOPICS, FOLLOWUP } from "@/content/data";
import { GUARDIOES_URL } from "@/lib/media";

export function LivingLab() {
  return (
    <>
      <Section tone="sand">
        <Heading eyebrow="A escola como laboratório vivo" title="Da cozinha à horta. Da ciência à prática." />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LAB_CARDS.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition hover:-translate-y-1.5 hover:shadow-soft">
                <div className="relative aspect-[4/3] overflow-hidden bg-forest">
                  {c.photo ? <Photo src={c.photo} alt={c.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="transition duration-700 group-hover:scale-105" /> : (
                    <div className="grid h-full place-items-center bg-gradient-to-br from-forest to-forest-3 text-leaf" aria-hidden>
                      <Icon name={c.icon} size={72} className="animate-float" strokeWidth={1.2} />
                    </div>
                  )}
                  <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-2xl bg-flame text-forest shadow-lg"><Icon name={c.icon} size={22} /></span>
                </div>
                <div className="p-6"><h3 className="text-lg font-bold text-forest">{c.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                  {!c.photo && <p className="mt-3 text-[11px] font-medium uppercase tracking-wider text-forest-3/70">Ilustração explicativa</p>}
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="experiencias" tone="white">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="Educação sustentável e Circuito Guardiões" title="Aprender, experimentar e transformar." lead="A jornada educativa conecta o funcionamento do biodigestor aos grandes temas da sustentabilidade, conforme a programação de cada edição." />
          {GUARDIOES_URL ? (
            <ExtLink href={GUARDIOES_URL} className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 font-bold text-white hover:bg-forest-3">Conheça os Guardiões da Amazônia <Icon name="ext" size={16} /></ExtLink>
          ) : (
            <span className="rounded-full border border-dashed border-forest/40 px-6 py-3.5 text-sm font-semibold text-forest/70">Site dos Guardiões da Amazônia · em breve</span>
          )}
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EDU_TOPICS.map((t, i) => (
            <Reveal as="li" key={t.title} delay={(i % 3) * 0.08}>
              <article className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-forest shadow-card">
                <Photo src={t.photo} alt={t.alt} fill sizes="(min-width:1024px) 33vw, 50vw" className="transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white"><h3 className="text-xl font-bold">{t.title}</h3><p className="mt-2 text-sm leading-relaxed text-white/80">{t.text}</p></div>
              </article>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-xs text-muted">Ações integradas entre projetos são identificadas para evitar dupla contagem de público.</p>
      </Section>

      <Section tone="forest">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Heading dark eyebrow="Formação e acompanhamento" title="O legado começa com quem mantém a transformação viva." lead="Educadores, gestores e equipes das cozinhas escolares são essenciais para integrar a tecnologia à rotina e multiplicar conhecimentos." />
            <Reveal delay={0.1} className="mt-10 flex items-baseline gap-4">
              <span className="font-display text-7xl font-extrabold text-leaf sm:text-8xl">55</span>
              <span className="max-w-[14rem] text-lg font-semibold leading-snug text-white/90">pessoas capacitadas para operação na edição Eneva</span>
            </Reveal>
            <Reveal delay={0.15}><ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {FOLLOWUP.map((f) => <li key={f} className="flex items-start gap-3 text-white/85"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf text-forest"><Icon name="check" size={14} strokeWidth={3} /></span>{f}</li>)}
            </ul></Reveal>
          </div>
          <Reveal x={40} y={0} className="grid grid-cols-2 gap-3">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl"><Photo src="municipios/itapiranga/02" alt="Equipe escolar em sala de treinamento com facilitadora" fill sizes="(min-width:1024px) 40vw, 100vw" /></div>
            <div className="relative aspect-square overflow-hidden rounded-3xl"><Photo src="eneva/13" alt="Técnico faz conexões na montagem do biodigestor" fill sizes="20vw" /></div>
            <div className="relative aspect-square overflow-hidden rounded-3xl"><Photo src="eneva/17" alt="Profissional na cozinha escolar com equipamento do projeto" fill sizes="20vw" /></div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
