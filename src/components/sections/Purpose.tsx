import { Section, Heading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";

export function Purpose() {
  return (
    <Section id="sobre" tone="cream">
      <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Heading eyebrow="Nosso propósito" title="A sustentabilidade se aprende vivendo." />
          <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
            <p>A escola é um dos espaços mais importantes para preparar as novas gerações para as transformações do mundo. Quando a ciência, a energia e o cuidado com os recursos fazem parte da rotina escolar, o aprendizado ultrapassa a sala de aula.</p>
            <p>O <strong className="text-forest">Escolas do Futuro</strong> aproxima estudantes, professores e equipes escolares de soluções reais para o aproveitamento de resíduos orgânicos, fortalecendo uma cultura de responsabilidade, inovação e desenvolvimento sustentável.</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
            {["Educação", "Tecnologia e energia", "Economia circular"].map((t) => (
              <span key={t} className="rounded-full bg-forest px-5 py-2 text-sm font-semibold text-white">{t}</span>
            ))}
          </Reveal>
        </div>
        <Reveal x={40} y={0} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-soft">
            <Photo src="eneva/03" alt="Mãos despejam resíduos orgânicos no funil do biodigestor HomeBiogas" fill sizes="(min-width:1024px) 45vw, 100vw" />
          </div>
          <div className="absolute -bottom-6 -left-4 max-w-[17rem] rounded-3xl bg-leaf p-6 text-forest shadow-xl sm:-left-10">
            <p className="font-display text-xl font-bold leading-snug">Transformar resíduos em recursos. Transformar conhecimento em futuro.</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
