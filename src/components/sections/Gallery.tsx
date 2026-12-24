"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Section, Heading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { FilmModal } from "@/components/FilmModal";
import { GALLERY, DEPOIMENTOS, GALLERY_FILTERS, REELS, THEME_LABEL, type Municipality, type Photo as P, type Theme } from "@/content/data";
import { PHOTO_DIMS } from "@/content/photo-dims";
import { media } from "@/lib/media";

type F = { edition: string; theme: Theme | "all"; city: Municipality | "all" };

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return <button type="button" aria-pressed={on} onClick={onClick} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${on ? "bg-forest text-white" : "bg-white text-forest ring-1 ring-forest/15 hover:bg-mint"}`}>{children}</button>;
}

export function Gallery() {
  const [f, setF] = useState<F>({ edition: "all", theme: "all", city: "all" });
  const [open, setOpen] = useState<number | null>(null);
  const [reel, setReel] = useState<string | null>(null);
  const items = useMemo(() => GALLERY.filter((p) => (f.edition === "all" || p.edition === f.edition) && (f.theme === "all" || p.theme === f.theme) && (f.city === "all" || p.city === f.city)), [f]);
  const set = <K extends keyof F>(k: K, v: F[K]) => setF((s) => ({ ...s, [k]: v }));
  const [dep, setDep] = useState<string | null>(null);
  const depData = DEPOIMENTOS.find((v) => v.id === dep);
  const reelData = REELS.find((r) => r.id === reel);

  return (
    <Section tone="cream">
      <Heading eyebrow="Vozes e melhores momentos" title="Histórias reais de quem transforma a escola." lead="Registros do projeto nas escolas. Use os filtros por edição, tema e município." />

      <div className="mt-10 grid gap-4">
        <div className="flex flex-wrap items-center gap-2"><span className="w-20 text-xs font-bold uppercase tracking-wider text-forest-3">Edição</span>
          {GALLERY_FILTERS.edition.map((e) => <Chip key={e.k} on={f.edition === e.k} onClick={() => set("edition", e.k)}>{e.l}</Chip>)}</div>
        <div className="flex flex-wrap items-center gap-2"><span className="w-20 text-xs font-bold uppercase tracking-wider text-forest-3">Tema</span>
          <Chip on={f.theme === "all"} onClick={() => set("theme", "all")}>Todos</Chip>
          {GALLERY_FILTERS.theme.map((t) => <Chip key={t.k} on={f.theme === t.k} onClick={() => set("theme", t.k)}>{t.l}</Chip>)}</div>
        <div className="flex flex-wrap items-center gap-2"><span className="w-20 text-xs font-bold uppercase tracking-wider text-forest-3">Município</span>
          <Chip on={f.city === "all"} onClick={() => set("city", "all")}>Todos</Chip>
          {GALLERY_FILTERS.city.map((c) => <Chip key={c} on={f.city === c} onClick={() => set("city", c)}>{c}</Chip>)}</div>
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">{items.length} {items.length === 1 ? "foto" : "fotos"}</p>
      <LayoutGroup>
        <motion.ul layout className="mt-4 columns-2 gap-3 sm:columns-3 lg:columns-4 [&>li]:mb-3">
          <AnimatePresence mode="popLayout">
            {items.map((p, idx) => {
              const [w, h] = PHOTO_DIMS[p.src] ?? [4, 3];
              return (
                <motion.li key={p.src} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.4 }} className="break-inside-avoid">
                  <button type="button" onClick={() => setOpen(idx)} className="group relative block w-full overflow-hidden rounded-2xl bg-forest shadow-card" aria-label={`Ampliar: ${p.caption}`}>
                    <div style={{ aspectRatio: `${w} / ${h}` }} className="relative"><Photo src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="transition duration-700 group-hover:scale-105" /></div>
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest/90 to-transparent p-3 pt-10 text-left text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">{p.caption}</span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
      {items.length === 0 && <p className="rounded-2xl bg-white p-8 text-center text-muted">Nenhuma foto neste recorte ainda. Tente outra combinação de filtros.</p>}

      <div className="mt-20 grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <h3 className="font-display text-3xl font-bold text-forest sm:text-4xl">Em movimento</h3>
          <p className="mt-4 max-w-md text-lg text-muted">Vídeos curtos do lançamento e das atividades nas escolas. Toque para assistir com som.</p>
        </Reveal>
        <ul className="no-scrollbar -mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0">
          {REELS.map((r) => (
            <li key={r.id} className="w-44 shrink-0 snap-start sm:w-52">
              <button type="button" onClick={() => setReel(r.id)} className="group relative block aspect-[9/16] w-full overflow-hidden rounded-3xl bg-forest shadow-soft" aria-label={`Assistir: ${r.title}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={media(`video/reel-${r.id}.jpg`)} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-forest/90 via-transparent" />
                <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-forest shadow-xl transition group-hover:scale-110"><Icon name="play" size={20} /></span>
                <span className="absolute inset-x-0 bottom-0 p-4 text-left text-sm font-semibold leading-snug text-white">{r.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-20">
        <Reveal>
          <h3 className="font-display text-3xl font-bold text-forest sm:text-4xl">Vozes de Rio Preto da Eva</h3>
          <p className="mt-4 max-w-2xl text-lg text-muted">Depoimentos gravados durante as ações do projeto nas escolas municipais de Rio Preto da Eva.</p>
        </Reveal>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEPOIMENTOS.map((v) => (
            <li key={v.id}>
              <button type="button" onClick={() => setDep(v.id)} className="group relative block aspect-video w-full overflow-hidden rounded-2xl bg-forest shadow-soft" aria-label={`Assistir: ${v.title}, ${v.school}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={media(`depoimentos/${v.id}.jpg`)} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/10" />
                <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-forest shadow-xl transition group-hover:scale-110"><Icon name="play" size={18} /></span>
                <span className="absolute inset-x-0 bottom-0 p-3 text-left text-xs font-semibold leading-snug text-white">{v.title} · {v.school}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
      {depData && <FilmModal open onClose={() => setDep(null)} src={media(`depoimentos/${depData.id}.mp4`)} poster={media(`depoimentos/${depData.id}.jpg`)} title={`${depData.title} · ${depData.school}`} />}
      {reelData && <FilmModal open onClose={() => setReel(null)} src={media(`video/reel-${reelData.id}.mp4`)} poster={media(`video/reel-${reelData.id}.jpg`)} title={`${reelData.title} · edição ${reelData.edition}`} vertical />}
    </Section>
  );
}

function Lightbox({ items, index, onClose, onIndex }: { items: P[]; index: number | null; onClose: () => void; onIndex: (n: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const go = useCallback((d: number) => index !== null && onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);
  useEffect(() => { const d = ref.current; if (!d) return; if (index !== null && !d.open) d.showModal(); if (index === null && d.open) d.close(); }, [index]);
  useEffect(() => {
    if (index === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [index, go]);
  const p = index !== null ? items[index] : null;
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label="Galeria ampliada" className="m-auto w-[min(96vw,1200px)] rounded-2xl bg-transparent p-0 text-white backdrop:bg-forest/95">
      {p && (
        <figure className="relative">
          <div className="relative flex max-h-[82vh] justify-center overflow-hidden rounded-2xl bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={media(`${p.src}.webp`)} alt={p.alt} className="max-h-[82vh] w-auto max-w-full object-contain" />
          </div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-sm"><span className="font-semibold">{p.caption}</span><span className="text-white/60">{p.edition === "eneva" ? "Eneva" : "Nova Era"} · {THEME_LABEL[p.theme]}{p.city ? ` · ${p.city}` : ""} · {(index ?? 0) + 1}/{items.length}</span></figcaption>
          <button type="button" onClick={onClose} aria-label="Fechar" className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-black/60 hover:bg-black/80"><Icon name="close" /></button>
          <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className="absolute left-3 top-[40%] grid h-12 w-12 place-items-center rounded-full bg-black/60 hover:bg-black/80"><Icon name="chevL" /></button>
          <button type="button" onClick={() => go(1)} aria-label="Próxima foto" className="absolute right-3 top-[40%] grid h-12 w-12 place-items-center rounded-full bg-black/60 hover:bg-black/80"><Icon name="chevR" /></button>
        </figure>
      )}
    </dialog>
  );
}
