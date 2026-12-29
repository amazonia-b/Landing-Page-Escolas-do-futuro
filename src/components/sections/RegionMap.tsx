"use client";
import { motion } from "framer-motion";
import { CITIES, type CityKey } from "@/content/data";
import { CITY_POINTS, MUNICIPALITY_PATHS } from "@/content/amazonas-map";

/**
 * Mapa de satélite da região atendida.
 * A imagem (public/media/mapa/regiao.webp) cobre longitude -60,45 a -57,65 e latitude -3,83 a -1,93.
 */
const BOX = { west: -60.45, north: -1.93, width: 1680, height: 1140, pxPerDeg: 600 };
const GEO: Record<CityKey, { lon: number; lat: number; below?: boolean; km?: number }> = {
  manaus: { lon: -60.0217, lat: -3.119, below: true },
  rioPretoDaEva: { lon: -59.6989, lat: -2.6989, km: 60 },
  itapiranga: { lon: -58.02, lat: -2.745, km: 225 },
  silves: { lon: -58.21, lat: -2.84, below: true, km: 205 },
};
const RIVERS = [
  { name: "Rio Negro", x: 1, y: 51 },
  { name: "Rio Solimões", x: 2, y: 77 },
  { name: "Rio Amazonas", x: 37, y: 75 },
  { name: "Rio Madeira", x: 59, y: 89 },
];
const px = (k: CityKey) => ({ x: (GEO[k].lon - BOX.west) * BOX.pxPerDeg, y: (BOX.north - GEO[k].lat) * BOX.pxPerDeg });
const KEYS = Object.keys(GEO) as CityKey[];

/** Converte os contornos do IBGE (mesma projeção de CITY_POINTS) para os pixels da imagem. */
const unit = (CITY_POINTS.itapiranga.x - CITY_POINTS.manaus.x) / (GEO.itapiranga.lon - GEO.manaus.lon);
const west = GEO.manaus.lon - CITY_POINTS.manaus.x / unit;
const north = GEO.manaus.lat + CITY_POINTS.manaus.y / unit;
const scale = BOX.pxPerDeg / unit;
const OUTLINE = `matrix(${scale} 0 0 ${scale} ${(west - BOX.west) * BOX.pxPerDeg} ${(BOX.north - north) * BOX.pxPerDeg})`;

export function RegionMap({ sel, onSelect }: { sel: CityKey; onSelect: (k: CityKey) => void }) {
  const name = (k: CityKey) => CITIES.find((c) => c.key === k)!.name;
  const km = GEO[sel].km;
  return (
    <figure className="-mx-2 overflow-hidden rounded-3xl bg-forest shadow-soft sm:mx-0 sm:rounded-[2rem]">
      <div className="relative aspect-[1680/1140]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/mapa/regiao.webp" alt="Imagem de satélite da região de Manaus e do Médio Amazonas, com a floresta e os rios" width={BOX.width} height={BOX.height} loading="lazy" className="absolute inset-0 h-full w-full" />

        <svg viewBox={`0 0 ${BOX.width} ${BOX.height}`} aria-hidden="true" className="absolute inset-0 h-full w-full">
          <motion.path key={sel} d={MUNICIPALITY_PATHS[sel]} transform={OUTLINE} fill="#ffb224" fillOpacity=".14" stroke="#ffd27a" strokeWidth="2" vectorEffect="non-scaling-stroke" initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
          {KEYS.filter((k) => k !== "manaus").map((k) => {
            const a = px("manaus"), b = px(k);
            const d = `M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${Math.min(a.y, b.y) - 210} ${b.x} ${b.y}`;
            return (
              <g key={k}>
                <path d={d} fill="none" stroke="#ffc54d" strokeWidth={sel === k ? 3 : 1.5} strokeDasharray="6 5" vectorEffect="non-scaling-stroke" opacity={sel === k || sel === "manaus" ? 1 : 0.55} />
                <circle r="9" fill="#fff"><animateMotion dur="3.2s" repeatCount="indefinite" path={d} /></circle>
              </g>
            );
          })}
        </svg>

        {RIVERS.map((r) => (
          <span key={r.name} aria-hidden="true" className="absolute whitespace-nowrap text-[9px] font-semibold italic text-white/85 [text-shadow:0_1px_3px_#000] sm:text-xs" style={{ left: `${r.x}%`, top: `${r.y}%` }}>{r.name}</span>
        ))}

        {KEYS.map((k) => {
          const p = px(k), on = sel === k;
          return (
            <button key={k} type="button" onClick={() => onSelect(k)} aria-pressed={on} aria-label={name(k)}
              className="absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center" style={{ left: `${(p.x / BOX.width) * 100}%`, top: `${(p.y / BOX.height) * 100}%`, zIndex: on ? 2 : 1 }}>
              {on && <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-flame/70" />}
              <span aria-hidden="true" className={`relative rounded-full border-2 border-white bg-flame shadow ${on ? "size-4" : "size-3"}`} />
              <span aria-hidden="true" className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold shadow-lg sm:text-[13px] ${GEO[k].below ? "top-full" : "bottom-full"} ${on ? "bg-flame text-forest" : "bg-white text-forest"}`}>{name(k)}</span>
            </button>
          );
        })}

        <div className="absolute bottom-2 right-2 z-[3] rounded-xl bg-forest/85 p-1.5 text-center backdrop-blur sm:bottom-3 sm:right-3 sm:p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/mapa/brasil.svg" alt="Localização no mapa do Brasil: estado do Amazonas, região Norte" width={120} height={120} className="size-14 sm:size-28" />
          <span className="block text-[9px] font-bold text-white sm:text-xs">Amazonas · Brasil</span>
        </div>
      </div>
      <figcaption className="p-4 text-white sm:px-6">
        <p className="text-sm font-bold" aria-live="polite"><span className="text-flame">{name(sel)}</span> · {km ? `cerca de ${km} km de Manaus, em linha reta` : "capital do Amazonas, ponto de partida do projeto"}</p>
        <p className="mt-1.5 text-[10px] leading-relaxed text-white/55">
          Imagem: <a href="https://s2maps.eu" target="_blank" rel="noopener noreferrer" className="underline">Sentinel-2 cloudless</a> por EOX (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" className="underline">CC BY 4.0</a>), com dados Copernicus Sentinel modificados (2016 e 2017), cores ajustadas. Limites: IBGE.
        </p>
      </figcaption>
    </figure>
  );
}
