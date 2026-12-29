"use client";
import { motion } from "framer-motion";
import { BIO_FOODS, BIO_PHASES, BIO_STEPS } from "@/content/data";

export interface Sim { matter: number; gas: number; fert: number; bucket: number; stove: boolean; tap: boolean; plant: number; eaten: string[] }

/**
 * No celular a arte é remontada em pé (cena-vertical.webp). Os efeitos continuam escritos nas
 * coordenadas da arte deitada; cada peça só ganha o mesmo deslocamento usado na montagem.
 */
const WIDE = { view: "34 62 1320 708", bowl: "", stove: "", bag: "", pill: "", jug: "" };
const TALL = {
  view: "0 0 860 1110",
  bowl: "translate(20 20) scale(1.25) translate(-75 -130)",
  stove: "translate(410 10) scale(1.25) translate(-1000 -105)",
  bag: "translate(-70 85)",
  pill: "translate(12 930) scale(1.35) translate(-1012 -425)",
  jug: "translate(430 845) scale(1.3) translate(-995 -515)",
};
const ART = "/media/biodigestor";

/** Contorno da bolsa na arte e as duas "janelas" do raio-X. */
const GAS_WINDOW = "M300 500 C 310 450, 370 432, 470 432 L 690 432 C 770 432, 815 455, 822 500 Z";
const LIQUID_WINDOW = "M265 516 L 828 516 C 850 540, 862 600, 850 640 Q 842 668 800 668 L 270 668 Q 225 668 225 635 C 225 590, 240 535, 265 516 Z";

/** Caminhos desenhados na arte, por onde corre a luz. */
const FLOW_IN = "M302 205 H376 C 418 206, 442 232, 442 284";
const FLOW_GAS = "M876 404 H896 C 918 404, 929 390, 929 362 V 215 C 930 180, 955 159, 1040 159";
const FLOW_FERT = "M920 606 C 945 603, 953 588, 953 560 V 508 C 954 480, 975 466, 1008 466";

/** Ligações entre as peças na versão em pé. */
const TALL_IN = "M318 118 C 366 122, 372 190, 370 340";
const TALL_GAS = "M808 489 C 846 486, 846 420, 826 372 C 800 318, 700 340, 688 282";
const TALL_FERT = "M850 692 C 866 790, 820 860, 640 850 C 450 840, 232 860, 212 928";

export function BioScene({ sim, step, phase, xray, tall, reduce, funnelRef, onStep, onStove, onTap, onWater }: {
  sim: Sim; step: number; phase: number; xray: boolean; tall: boolean; reduce: boolean;
  funnelRef: React.RefObject<SVGEllipseElement | null>;
  onStep: (n: number) => void; onStove: () => void; onTap: () => void; onWater: () => void;
}) {
  const L = tall ? TALL : WIDE;
  const digesting = sim.matter > 0;
  const [c0, c1, c2, c3] = BIO_STEPS.map((s) => s.color);
  const tint = BIO_PHASES[phase].color;
  const chunks = digesting ? sim.eaten.slice(-Math.min(6, Math.ceil(sim.matter / 18))) : [];
  const gasTop = 500 - (14 + sim.gas * 0.54);
  const flow = (d: string, color: string, on: boolean) => on && (
    <path d={d} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" className="bio-flow" style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
  );
  const ring = (n: number, x: number, y: number, w: number, h: number, color: string) => (
    <rect x={x} y={y} width={w} height={h} rx={h / 2} fill="transparent" stroke={step === n ? color : "transparent"} strokeWidth="5" onClick={() => onStep(n)} className="cursor-pointer" style={{ filter: `drop-shadow(0 0 10px ${color})` }} />
  );

  const pipe = (d: string, color: string, head: string) => (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={color} strokeWidth="7" opacity=".75" style={{ filter: `drop-shadow(0 0 7px ${color})` }} />
      <path d={head} stroke={color} strokeWidth="8" strokeLinejoin="round" />
    </g>
  );

  return (
    <svg
      viewBox={L.view}
      className="block max-h-[max(330px,50svh)] w-full select-none md:max-h-[max(300px,48vh)]"
      role="img"
      aria-label={`Simulação do biodigestor. Gás em ${Math.round(sim.gas)}%, biofertilizante em ${Math.round(sim.fert)}%. Use os botões abaixo para interagir.`}
    >
      <defs>
        <clipPath id="bio-liquid"><path d={LIQUID_WINDOW} /></clipPath>
        <clipPath id="bio-gas"><path d={GAS_WINDOW} /></clipPath>
      </defs>
      {tall ? (
        <>
          <image href={`${ART}/cena-vertical.webp`} width="860" height="1110" />
          {pipe(TALL_IN, "#8fe04a", "M354 320 L370 344 L386 320")}
          {pipe(TALL_GAS, "#ffc21f", "M672 306 L688 280 L710 300")}
          {pipe(TALL_FERT, "#8fe04a", "M196 908 L212 932 L232 912")}
        </>
      ) : (
        <image href={`${ART}/cena.webp`} x="34" y="62" width="1320" height="708" />
      )}

      {flow(tall ? TALL_IN : FLOW_IN, "#d8ffb0", step === 0)}
      {flow(tall ? TALL_GAS : FLOW_GAS, "#fff0b0", sim.stove || step === 2)}
      {flow(tall ? TALL_FERT : FLOW_FERT, "#e4ffc4", sim.tap || step === 3)}

      <g transform={L.bag}>
      {/* raio-X */}
      <g style={{ opacity: xray ? 1 : 0, transition: "opacity .5s" }} onClick={() => onStep(1)} className="cursor-pointer">
        <g clipPath="url(#bio-gas)">
          <rect x="300" y="430" width="530" height="70" fill="#05120b" opacity=".85" />
          <motion.image href={`${ART}/gas.webp`} x="300" width="525" height="72" preserveAspectRatio="none" initial={false} animate={{ y: gasTop }} />
          {sim.gas > 3 && Array.from({ length: Math.ceil(sim.gas / 14) }, (_, i) => (
            <circle key={i} cx={380 + ((i * 97) % 360)} cy={494 - ((i * 13) % 34)} r={4 + (i % 3) * 2} fill="#eaffd0" fillOpacity=".35" stroke="#f4ffe6" className="bio-swim" style={{ animationDelay: `${-i * 0.6}s` }} />
          ))}
        </g>
        <path d={GAS_WINDOW} fill="none" stroke="#c9d6ce" strokeOpacity=".7" strokeWidth="4" />
        <g clipPath="url(#bio-liquid)">
          <image href={`${ART}/liquido.webp`} x="222" y="512" width="638" height="160" preserveAspectRatio="none" />
          <rect x="222" y="512" width="638" height="160" fill={tint} opacity=".16" style={{ transition: "fill .4s" }} />
          {chunks.map((id, i) => (
            <text key={i} x={300 + i * 88} y={580 + (i % 2) * 52} fontSize={22 + Math.min(20, sim.matter / 3)} className="bio-swim" style={{ animationDelay: `${-i * 0.9}s` }}>{BIO_FOODS.find((f) => f.id === id)?.icon}</text>
          ))}
          {Array.from({ length: 14 }, (_, i) => (
            <rect key={i} x={262 + ((i * 137) % 530)} y={545 + ((i * 47) % 100)} width={phase === 3 ? 13 : 26} height={phase === 3 ? 13 : 10} rx="7" fill={tint} stroke="#10251a" strokeOpacity=".5" className="bio-swim" style={{ animationDelay: `${-i * 0.55}s`, animationDuration: digesting ? "1.8s" : "5s" }} />
          ))}
          {digesting && Array.from({ length: 14 }, (_, i) => (
            <circle key={i} cx={290 + ((i * 71) % 500)} cy={655 - (i % 4) * 10} r={4 + (i % 3) * 2} fill="none" stroke="#f1ffe0" strokeWidth="2" className="bio-rise" style={{ animationDelay: `${i * 0.19}s` }} />
          ))}
        </g>
        <path d={LIQUID_WINDOW} fill="none" stroke="#c9d6ce" strokeOpacity=".7" strokeWidth="4" />
      </g>

      {/* áreas clicáveis: tigela e bolsa */}
      <g transform={tall ? "translate(70 -85)" : ""}><g transform={L.bowl}><rect x="85" y="145" width="225" height="225" fill="transparent" onClick={() => onStep(0)} className="cursor-pointer" /></g></g>
      {!xray && <path d={LIQUID_WINDOW} fill="transparent" onClick={() => onStep(1)} className="cursor-pointer" />}
      <ellipse ref={funnelRef} cx="440" cy="292" rx="84" ry="14" fill="transparent" stroke={step === 0 ? c0 : "transparent"} strokeWidth="4" onClick={() => onStep(0)} className="cursor-pointer" />
      {step === 0 && <ellipse cx="440" cy="292" rx="84" ry="14" fill="none" stroke={c0} strokeWidth="3" className="bio-ping" />}

      {ring(1, 578, 250, 244, 52, c1)}
      {/* torneira */}
      <g onClick={onTap} className="cursor-pointer">
        {!sim.tap && sim.fert >= 10 && <circle cx="898" cy="603" r="30" fill="none" stroke={c3} strokeWidth="4" className="bio-ping" />}
        {sim.tap && !tall && <path d="M903 618 C 935 700, 1010 700, 1040 660" fill="none" stroke="#b9a92f" strokeWidth="9" strokeLinecap="round" className="bio-flow" />}
        <circle cx="898" cy="603" r="42" fill="transparent" />
      </g>
      </g>

      <g transform={L.pill}>{ring(3, 1024, 431, 292, 70, c3)}</g>

      <g transform={L.stove}>
      {ring(2, 1060, 120, 226, 76, c2)}

      {/* fogão */}
      <g onClick={onStove} className="cursor-pointer">
        {sim.stove && (
          <g className="bio-flick" style={{ filter: "drop-shadow(0 0 16px #2f8cff)" }}>
            <image href={`${ART}/chama.webp`} x="1090" y="196" width="176" height="76" opacity={0.6 + Math.min(1, sim.gas / 25) * 0.4} />
          </g>
        )}
        {!sim.stove && sim.gas >= 10 && <ellipse cx="1177" cy="262" rx="46" ry="18" fill="none" stroke={c2} strokeWidth="4" className="bio-ping" />}
        <rect x="1025" y="205" width="325" height="130" fill="transparent" />
      </g>
      </g>

      {sim.tap && tall && <path d="M836 708 C 846 800, 800 852, 700 850 C 610 848, 540 830, 530 868" fill="none" stroke="#b9a92f" strokeWidth="11" strokeLinecap="round" className="bio-flow" />}

      {/* galão e horta */}
      <g transform={L.jug}>
      <g onClick={onWater} className="cursor-pointer">
        <rect x="1024" y="572" width="11" height="98" rx="5" fill="#04140c" opacity=".7" />
        <motion.rect x="1024" width="11" rx="5" fill="#d9cf4a" initial={false} animate={{ y: 670 - sim.bucket * 0.98, height: sim.bucket * 0.98 }} />
        <motion.g initial={false} animate={{ scale: 1 + sim.plant * 0.09 }} style={{ originX: 0.5, originY: 1 }}>
          <image href={`${ART}/alface.webp`} x="1084" y="530" width="224" height="162" />
        </motion.g>
        {!reduce && sim.plant > 0 && Array.from({ length: 7 }, (_, i) => (
          <motion.circle key={`${sim.plant}-${i}`} cx={1110 + i * 28} r="6" fill="#9fdcff" initial={{ cy: 500, opacity: 1 }} animate={{ cy: 620, opacity: 0 }} transition={{ duration: 0.9, delay: (i % 3) * 0.18, repeat: 2 }} />
        ))}
        <rect x="1012" y="525" width="300" height="180" fill="transparent" />
      </g>
      </g>
    </svg>
  );
}
