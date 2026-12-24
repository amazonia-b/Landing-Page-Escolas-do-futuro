"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Photo } from "@/components/ui/Photo";
import { Icon } from "@/components/ui/Icon";
import { FilmModal } from "@/components/FilmModal";
import { media } from "@/lib/media";

const SLIDES = [
  { src: "eneva/27", alt: "Equipe, direção escolar e parceiros no lançamento do Escolas do Futuro", pos: "50% 35%" },
  { src: "eneva/01", alt: "Estudantes ao lado do biodigestor e do painel \"Cuidando melhor do nosso resíduo\"", pos: "50% 40%" },
  { src: "eneva/25", alt: "Estudantes uniformizados posam com facilitador do projeto", pos: "50% 35%" },
  { src: "eneva/22", alt: "Equipe do projeto e representante da Eneva em uma das escolas", pos: "50% 30%" },
  { src: "eneva/28", alt: "Mesa de abertura do lançamento em uma quadra escolar", pos: "50% 55%" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [film, setFilm] = useState(false);

  useEffect(() => {
    if (reduce || !playing) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [reduce, playing]);

  return (
    <section id="topo" aria-label="Abertura" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-forest text-white">
      <div className="absolute inset-0 -z-10">
        <AnimatePresence initial={false}>
          <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.6, ease: "easeInOut" }}>
            <motion.div className="absolute inset-0" initial={{ scale: reduce ? 1 : 1.12 }} animate={{ scale: 1 }} transition={{ duration: 9, ease: "linear" }}>
              <Photo src={SLIDES[i].src} alt={SLIDES[i].alt} fill priority={i === 0} sizes="100vw" style={{ objectPosition: SLIDES[i].pos }} />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/70 to-forest/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest/85 via-forest/35 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-36 sm:px-8 sm:pb-20">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur">
          <span className="h-2 w-2 animate-flame rounded-full bg-flame" /> Escolas do Futuro · 2026
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl text-balance text-4xl font-extrabold leading-[1.03] sm:text-6xl lg:text-7xl">
          A escola como <span className="text-leaf">laboratório vivo</span> da transformação sustentável.
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.8 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
          Educação, inovação e energia renovável para transformar resíduos em oportunidades de aprendizagem na Amazônia.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }} className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#impacto" className="inline-flex items-center gap-2 rounded-full bg-flame px-7 py-4 font-bold text-forest shadow-xl shadow-flame/25 transition hover:-translate-y-0.5 hover:bg-flame-2">Conheça nosso impacto <Icon name="arrow" size={20} /></a>
          <a href="#parceiro" className="rounded-full border border-white/40 bg-white/10 px-7 py-4 font-semibold backdrop-blur transition hover:bg-white hover:text-forest">Seja parceiro</a>
          <button type="button" onClick={() => setFilm(true)} className="group inline-flex items-center gap-3 rounded-full px-3 py-2 font-semibold text-white/90 hover:text-white">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white/15 ring-1 ring-white/40 backdrop-blur transition group-hover:scale-110 group-hover:bg-white group-hover:text-forest"><Icon name="play" size={18} /></span>
            Assistir ao filme
          </button>
        </motion.div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-white/20 pt-6">
          <p className="max-w-xl text-sm text-white/70">Realização <strong className="text-white">Amazônia B</strong> e <strong className="text-white">Instituto Ecoleta</strong> · Patrocínio 2026 <strong className="text-white">Eneva</strong> e <strong className="text-white">Nova Era</strong></p>
          <div className="flex items-center gap-4" role="group" aria-label="Controle do carrossel de fotos">
            <div className="flex gap-2" aria-hidden>
              {SLIDES.map((_, n) => <button key={n} tabIndex={-1} onClick={() => setI(n)} className={`h-1.5 rounded-full transition-all ${n === i ? "w-10 bg-flame" : "w-4 bg-white/40 hover:bg-white/70"}`} />)}
            </div>
            {!reduce && (
              <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pausar fotos" : "Retomar fotos"} className="grid h-10 w-10 place-items-center rounded-full border border-white/30 hover:bg-white/15">
                <Icon name={playing ? "pause" : "play"} size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
      <FilmModal open={film} onClose={() => setFilm(false)} src={media("video/filme-institucional.mp4")} poster={media("video/filme-institucional.jpg")} title="Filme institucional — Escolas do Futuro (Amazônia B)" />
    </section>
  );
}
