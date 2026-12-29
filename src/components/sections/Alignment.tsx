import { Section, Heading, ExtLink } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { REFS } from "@/content/data";
import { OdsGrid } from "./OdsGrid";

export function Alignment() {
  return (
    <Section tone="white">
      <Heading eyebrow="Impacto local, compromisso global" title="Da escola para o território. Do território para o mundo." />
      <OdsGrid />
      <Reveal delay={0.1} className="mt-12 overflow-hidden rounded-3xl border border-forest/10">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Referências estratégicas e aplicação conceitual</caption>
          <thead className="bg-forest text-white"><tr><th scope="col" className="px-5 py-4 font-bold">Referência</th><th scope="col" className="px-5 py-4 font-bold">Aplicação conceitual</th></tr></thead>
          <tbody>
            {REFS.map((r, i) => (
              <tr key={r.name} className={i % 2 ? "bg-white" : "bg-mint"}>
                <th scope="row" className="px-5 py-4 font-semibold text-forest"><ExtLink href={r.href} className="inline-flex items-center gap-1.5 hover:underline">{r.name}<Icon name="ext" size={13} /></ExtLink></th>
                <td className="px-5 py-4 text-muted">{r.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
      <p className="mt-4 text-xs text-muted">Referências conceituais, sem sugerir certificação ou parceria formal com organismos internacionais.</p>
    </Section>
  );
}
