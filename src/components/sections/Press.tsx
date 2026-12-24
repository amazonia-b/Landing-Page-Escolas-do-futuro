"use client";
import { useState } from "react";
import { Section, Heading, ExtLink } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { Icon } from "@/components/ui/Icon";
import { CLIPS, MEDIA_TOTALS } from "@/content/data";

const fmtDate = (iso: string) => new Date(iso + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).replace(".", "");

export function Press() {
  const [medium, setMedium] = useState<"all" | "Portal" | "TV" | "Rádio">("all");
  const list = CLIPS.filter((c) => medium === "all" || c.medium === medium);
  return (
    <Section id="midia" tone="forest">
      <Heading dark eyebrow="Escolas do Futuro na mídia" title="Uma transformação que ganha voz na sociedade." />
      <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.4fr]">
        <Reveal className="rounded-[2rem] bg-leaf p-8 text-forest">
          <p className="text-xs font-bold uppercase tracking-[0.18em]">Eneva 2026</p>
          <p className="mt-2 font-display text-8xl font-extrabold leading-none"><CountUp value={MEDIA_TOTALS.total} /></p>
          <p className="mt-2 text-xl font-bold">registros de mídia</p>
          <p className="mt-3 text-sm font-medium text-forest/80">{MEDIA_TOTALS.launch} de lançamento e {MEDIA_TOTALS.continuity} de continuidade.</p>
          <ul className="mt-7 grid grid-cols-2 gap-3">
            {MEDIA_TOTALS.byType.map((t) => <li key={t.k} className="rounded-2xl bg-white/45 p-4"><span className="block font-display text-3xl font-extrabold"><CountUp value={t.v} /></span><span className="text-sm font-semibold">{t.k}</span></li>)}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold">
            <ExtLink href={MEDIA_TOTALS.clippings.launch} className="inline-flex items-center gap-1 rounded-full bg-forest px-4 py-2 text-white">Clipping de lançamento <Icon name="ext" size={12} /></ExtLink>
            <ExtLink href={MEDIA_TOTALS.clippings.continuity} className="inline-flex items-center gap-1 rounded-full bg-forest px-4 py-2 text-white">Clipping de continuidade <Icon name="ext" size={12} /></ExtLink>
          </div>
        </Reveal>

        <div>
          <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo de veículo">
            {(["all", "Portal", "TV", "Rádio"] as const).map((m) => <button key={m} type="button" aria-pressed={medium === m} onClick={() => setMedium(m)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${medium === m ? "bg-flame text-forest" : "bg-white/10 text-white hover:bg-white/20"}`}>{m === "all" ? "Todos" : m}</button>)}
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {list.map((c, i) => (
              <Reveal as="li" key={c.href} delay={(i % 2) * 0.06}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className={`group flex h-full flex-col rounded-3xl border p-5 transition hover:-translate-y-1 ${c.featured ? "border-flame/60 bg-flame/10" : "border-white/15 bg-white/[0.06]"} hover:bg-white/15`}>
                  <div className="flex items-center justify-between gap-2"><span className="text-sm font-bold text-leaf">{c.vehicle}</span><span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold">{c.medium}</span></div>
                  <h3 className="mt-3 flex-1 text-base font-semibold leading-snug text-white">{c.title}</h3>
                  <p className="mt-4 flex items-center justify-between text-xs text-white/60"><time dateTime={c.date}>{fmtDate(c.date)}</time><span className="inline-flex items-center gap-1 font-semibold text-white/80 group-hover:text-flame">Ler matéria <Icon name="ext" size={12} /></span></p>
                </a>
              </Reveal>
            ))}
          </ul>
          <p className="mt-4 text-xs text-white/55">Seleção curada. Contagens por edição e ano; sem estimativas financeiras de exposição. Links originais dos veículos.</p>
        </div>
      </div>
    </Section>
  );
}
