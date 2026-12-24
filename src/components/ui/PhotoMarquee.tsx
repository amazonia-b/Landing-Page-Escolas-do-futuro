import { Photo } from "@/components/ui/Photo";
import { GALLERY, type Photo as P } from "@/content/data";

function Row({ items, reverse }: { items: P[]; reverse?: boolean }) {
  return (
    <div className="flex w-max motion-safe:animate-[marquee_70s_linear_infinite] hover:[animation-play-state:paused]" style={reverse ? { animationDirection: "reverse" } : undefined}>
      {[...items, ...items].map((p, i) => (
        <figure key={i} aria-hidden={i >= items.length} className="relative mr-4 h-44 w-64 shrink-0 overflow-hidden rounded-3xl shadow-card sm:h-56 sm:w-80">
          <Photo src={p.src} alt={i >= items.length ? "" : p.alt} fill sizes="320px" className="transition duration-700 hover:scale-110" />
        </figure>
      ))}
    </div>
  );
}

/** Faixa de fotos em movimento (duas linhas em sentidos opostos). Pausa ao passar o mouse; parada para quem prefere menos movimento. */
export function PhotoMarquee() {
  const pick = GALLERY.filter((_, i) => i % 2 === 0).slice(0, 16);
  return (
    <div className="space-y-4 overflow-hidden bg-cream py-10" role="region" aria-label="Faixa de fotos do projeto">
      <Row items={pick.slice(0, 8)} />
      <Row items={pick.slice(8, 16)} reverse />
    </div>
  );
}
