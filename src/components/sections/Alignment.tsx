import { Section, Heading, ExtLink } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { ODS, REFS } from "@/content/data";

export function Alignment() {
  return (
    <Section tone="white">
      <Heading eyebrow="Impacto local, compromisso global" title="Da escola para o território. Do território para o mundo." />
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {ODS.map((o, i) => (
          <Reveal as="li" key={o.n} delay={i * 0.07}>
            <div className="flex h-full flex-col justify-between rounded-2xl p-5 text-white shadow-card transition hover:-translate-y-1" style={{ background: o.color }}>
              <span className="font-display text-5xl font-extrabold leading-none">{o.n}</span>
              <span className="mt-6 text-sm font-bold leading-tight"><span className="sr-only">ODS {o.n} — </span>{o.label}</span>
            </div>
          </Reveal>
        ))}
      </ul>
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
