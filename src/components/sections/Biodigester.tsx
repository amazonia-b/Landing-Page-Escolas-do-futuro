import { Section, Heading, ExtLink } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { Parallax } from "@/components/ui/Parallax";
import { Icon } from "@/components/ui/Icon";
import { FABRICANTE_DOCS } from "@/content/data";
import { BioLab } from "./BioLab";

export function Biodigester() {
  return (
    <Section id="biodigestores" tone="white">
      <Heading eyebrow="Como funciona o biodigestor" title="O que antes era resíduo pode voltar ao ciclo como energia e nutriente." lead="Experimente: alimente o biodigestor, olhe por dentro, acenda o fogão e regue a horta." />

      <div className="mt-12">
        <BioLab />
      </div>

      <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl shadow-card"><Parallax amount={6}><Photo src="eneva/12" alt="Biodigestor instalado ao lado do reservatório de biofertilizante" fill sizes="(min-width:1024px) 40vw, 100vw" /></Parallax></div>
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-card"><Parallax amount={6}><Photo src="eneva/05" alt="Biodigestor HomeBiogas com funil de alimentação" fill sizes="25vw" /></Parallax></div>
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-card"><Parallax amount={6}><Photo src="eneva/08" alt="Torneira de saída do biofertilizante" fill sizes="25vw" /></Parallax></div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-3xl bg-forest p-6 text-white">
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
