"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BIO_FOODS, BIO_PHASES, BIO_STEPS } from "@/content/data";
import { useSoftReducedMotion } from "@/lib/motion";
import { BioScene, type Sim } from "./BioScene";

type Food = (typeof BIO_FOODS)[number];
type Flight = { key: number; icon: string; x: number; y: number; tx: number; ty: number; ok: boolean };

const START: Sim = { matter: 0, gas: 0, fert: 0, bucket: 0, stove: false, tap: false, plant: 0, eaten: [] };

/** Um passo da simulação ilustrativa (tempo acelerado). */
function tick(s: Sim): Sim {
  const used = Math.min(s.matter, 0.9);
  const pour = s.tap ? Math.min(s.fert, 2.2, 100 - s.bucket) : 0;
  const gas = Math.max(0, Math.min(100, s.gas + used * 1.1 - (s.stove ? 0.7 : 0)));
  const fert = Math.max(0, Math.min(100, s.fert + used * 0.9 - pour));
  return { ...s, matter: s.matter - used, gas, fert, bucket: s.bucket + pour, stove: s.stove && gas > 0, tap: s.tap && pour > 0 };
}

const narrowQ = "(max-width: 767px)";
const subscribe = (cb: () => void) => { const m = window.matchMedia(narrowQ); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };

export function BioLab() {
  const reduce = useSoftReducedMotion();
  const narrow = useSyncExternalStore(subscribe, () => window.matchMedia(narrowQ).matches, () => false);
  const [sim, setSim] = useState(START);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState(0);
  const [xray, setXray] = useState(true);
  const [tour, setTour] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [done, setDone] = useState({ inside: false, cooked: false });
  const card = useRef<HTMLDivElement>(null);
  const funnel = useRef<SVGEllipseElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const dragging = useRef(false);
  const flightId = useRef(0);

  const running = sim.matter > 0 || sim.stove || sim.tap;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSim(tick), 100);
    return () => clearInterval(t);
  }, [running]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const stopTour = () => { timers.current.forEach(clearTimeout); timers.current = []; setTour(false); };
  const go = (n: number) => { setStep(n); setMsg(null); if (n === 1) { setXray(true); setDone((d) => ({ ...d, inside: true })); } };

  const swallow = (f: Food) => {
    setMsg({ ok: f.ok, text: f.ok ? `${f.why} Entrou com a mesma quantidade de água.` : `Ops! ${f.why}` });
    if (f.ok) setSim((s) => ({ ...s, matter: Math.min(100, s.matter + 22), eaten: [...s.eaten, f.id] }));
  };

  const feed = (f: Food, from: Element | null) => {
    setStep(0);
    const box = card.current?.getBoundingClientRect();
    const a = from?.getBoundingClientRect();
    const b = funnel.current?.getBoundingClientRect();
    if (reduce || !box || !a || !b) return swallow(f);
    const key = ++flightId.current;
    setFlights((l) => [...l, { key, icon: f.icon, ok: f.ok, x: a.left - box.left + a.width / 2, y: a.top - box.top + a.height / 2, tx: b.left - box.left + b.width / 2, ty: b.top - box.top + 8 }]);
    setTimeout(() => { setFlights((l) => l.filter((x) => x.key !== key)); swallow(f); }, 700);
  };

  const stove = () => {
    go(2);
    if (!sim.stove && sim.gas < 3) return setMsg({ ok: false, text: "Ainda não há biogás. Alimente o biodigestor e aguarde a digestão." });
    if (!sim.stove) setDone((d) => ({ ...d, cooked: true }));
    setSim((s) => ({ ...s, stove: !s.stove }));
  };
  const tap = () => {
    go(3);
    if (!sim.tap && sim.fert < 3) return setMsg({ ok: false, text: "Ainda não há biofertilizante. Alimente o biodigestor primeiro." });
    if (!sim.tap && sim.bucket >= 100) return setMsg({ ok: false, text: "O balde está cheio. Regue a horta!" });
    setSim((s) => ({ ...s, tap: !s.tap }));
  };
  const water = () => {
    go(3);
    if (sim.bucket < 10) return setMsg({ ok: false, text: "Abra a torneira e encha o balde antes de regar." });
    setMsg({ ok: true, text: "Horta nutrida! Na prática, a diluição e o uso seguem orientação técnica." });
    setSim((s) => ({ ...s, tap: false, bucket: 0, plant: Math.min(3, s.plant + 1) }));
  };

  const reset = () => { stopTour(); setSim(START); setStep(0); setPhase(0); setXray(true); setMsg(null); setDone({ inside: false, cooked: false }); };

  const startTour = () => {
    reset(); setTour(true);
    const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));
    [0, 2, 3].forEach((i, k) => at(500 + k * 1100, () => feed(BIO_FOODS[i], document.getElementById(`bio-food-${BIO_FOODS[i].id}`))));
    at(4500, () => go(1));
    BIO_PHASES.forEach((_, i) => at(4600 + i * 2400, () => setPhase(i)));
    at(14500, () => { go(2); setDone((d) => ({ ...d, cooked: true })); setSim((s) => ({ ...s, stove: true })); });
    at(19000, () => { go(3); setSim((s) => ({ ...s, stove: false, tap: true })); });
    at(22500, () => setSim((s) => ({ ...s, tap: false, bucket: 0, plant: 3 })));
    at(24500, () => setTour(false));
  };

  const missions = [
    { label: "Alimente 3 vezes", ok: sim.eaten.length >= 3 },
    { label: "Conheça a biodigestão", ok: done.inside },
    { label: "Acenda o fogão", ok: done.cooked },
    { label: "Regue a horta", ok: sim.plant > 0 },
  ];
  const complete = missions.every((m) => m.ok);
  const color = BIO_STEPS[step].color;
  const ctrl = "whitespace-nowrap rounded-full border border-white/25 px-2.5 py-1.5 text-[11px] md:px-4 md:py-2 md:text-xs font-bold transition hover:bg-white hover:text-forest";

  return (
    <div ref={card} onPointerDownCapture={(e) => { if (tour && !(e.target as Element).closest("[data-tour]")) stopTour(); }}
      className="relative -mx-3 flex flex-col rounded-3xl bg-[#092414] p-3 text-white shadow-soft sm:mx-0 sm:rounded-[2rem] sm:p-8">
      <div className="contents md:flex md:flex-wrap md:items-center md:justify-between md:gap-3">
        <ul className="order-6 mt-4 flex flex-wrap justify-center gap-2 md:order-none md:mt-0" aria-label="Missões">
          {missions.map((m) => (
            <li key={m.label} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${m.ok ? "bg-leaf text-forest" : "bg-white/10 text-white/75"}`}>{m.ok ? "✓" : "○"} {m.label}</li>
          ))}
        </ul>
        <div className="order-1 flex flex-wrap justify-center gap-1.5 md:order-none md:gap-2">
          <button type="button" data-tour onClick={tour ? stopTour : startTour} className="whitespace-nowrap rounded-full bg-flame px-2.5 py-1.5 text-[11px] md:px-4 md:py-2 md:text-xs font-bold text-forest transition hover:brightness-110">{tour ? "■ Parar" : "▶ Ver o ciclo sozinho"}</button>
          <button type="button" onClick={() => setXray((v) => !v)} aria-pressed={xray} className={ctrl}>{xray ? "Ver por fora" : "Raio-X"}</button>
          <button type="button" onClick={reset} className={ctrl}>↺ Recomeçar</button>
        </div>
      </div>

      <div className="order-3 mt-2 md:order-none md:mt-4">
        <BioScene sim={sim} step={step} phase={phase} xray={xray} tall={narrow} reduce={reduce} funnelRef={funnel} onStep={go} onStove={stove} onTap={tap} onWater={water} />
      </div>

      {/* medidores */}
      <div className="order-5 mt-4 grid grid-cols-3 gap-2 sm:gap-4 md:order-none md:mt-3">
        {[
          { label: "Digerindo", v: sim.matter, c: BIO_STEPS[1].color },
          { label: "Biogás", v: sim.gas, c: BIO_STEPS[2].color },
          { label: "Biofertilizante", v: sim.fert, c: BIO_STEPS[3].color },
        ].map((g) => (
          <div key={g.label}>
            <p className="flex justify-between gap-1 text-[11px] font-semibold text-white/70 sm:text-xs"><span>{g.label}</span><span>{Math.round(g.v)}%</span></p>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full transition-[width] duration-200" style={{ width: `${g.v}%`, background: g.c }} /></div>
          </div>
        ))}
      </div>

      {/* etapas */}
      <ol className="order-2 mt-3 grid grid-cols-4 gap-1.5 md:order-none md:mt-5 md:gap-2">
        {BIO_STEPS.map((s, i) => (
          <li key={s.n}>
            <button type="button" onClick={() => go(i)} aria-current={step === i ? "step" : undefined}
              className="h-full w-full rounded-xl border-2 px-0.5 py-1.5 text-center text-[10px] font-bold leading-tight transition md:rounded-2xl md:px-3 md:py-3 md:text-left md:text-sm md:hover:-translate-y-0.5"
              style={{ borderColor: s.color, background: step === i ? s.color : "transparent", color: step === i ? "#0d1f17" : "#fff", boxShadow: step === i ? `0 0 28px -4px ${s.color}` : "none" }}>
              <span className="block text-sm md:mr-2 md:inline md:text-base" style={{ color: step === i ? "#0d1f17" : s.color }}>{s.n}</span>{s.title}
            </button>
          </li>
        ))}
      </ol>

      {/* painel da etapa */}
      <div className="order-4 mt-3 min-h-40 min-w-0 rounded-3xl bg-white/[0.07] p-3 sm:p-5 md:order-none md:mt-4 md:min-h-44" style={{ borderTop: `3px solid ${color}` }}>
        <p className="text-sm font-semibold leading-snug md:text-lg md:leading-relaxed" aria-live="polite">{msg ? <span style={{ color: msg.ok ? "#9ff0a2" : "#ffb4a8" }}>{msg.text}</span> : BIO_STEPS[step].text}</p>

        {step === 0 && (
          <>
          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pt-1 md:mt-4 md:flex-wrap md:overflow-visible">
            {BIO_FOODS.map((f) => (
              <motion.button key={f.id} id={`bio-food-${f.id}`} type="button" drag={!narrow} dragSnapToOrigin whileDrag={{ scale: 1.25, zIndex: 40 }} whileHover={{ y: -4 }} whileTap={{ scale: 0.92 }}
                onDragStart={() => { dragging.current = true; }}
                onDragEnd={(_, info) => {
                  setTimeout(() => { dragging.current = false; }, 50);
                  const r = funnel.current?.getBoundingClientRect();
                  if (!r) return;
                  const x = info.point.x - window.scrollX, y = info.point.y - window.scrollY;
                  if (x > r.left - 40 && x < r.right + 40 && y > r.top - 60 && y < r.bottom + 30) swallow(f);
                }}
                onClick={(e) => { if (!dragging.current) feed(f, e.currentTarget); }}
                className="relative flex w-[4.6rem] shrink-0 cursor-pointer md:w-[5.6rem] md:cursor-grab flex-col items-center rounded-2xl bg-white/10 px-1 py-2 text-center hover:bg-white/20 active:cursor-grabbing">
                <span className="text-3xl" aria-hidden="true">{f.icon}</span>
                <span className="mt-1 text-[11px] font-semibold leading-tight">{f.label}</span>
              </motion.button>
            ))}
          </div>
          <p className="mt-2 text-xs text-white/60">{narrow ? "Deslize para ver mais. " : ""}Nem tudo pode entrar: teste e descubra!</p>
          </>
        )}

        {step === 1 && (
          <div className="mt-4">
            <div className="flex flex-wrap gap-2">
              {BIO_PHASES.map((p, i) => (
                <button key={p.name} type="button" onClick={() => { setPhase(i); setXray(true); }} aria-pressed={phase === i} className="rounded-full border-2 px-4 py-2 text-xs font-bold"
                  style={{ borderColor: p.color, background: phase === i ? p.color : "transparent", color: phase === i ? "#0d1f17" : "#fff" }}>{i + 1}. {p.name}</button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={phase} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }}>
                <p className="mt-3 flex flex-wrap items-center gap-2 text-sm font-bold">
                  <span className="rounded-xl bg-white/10 px-3 py-2">{BIO_PHASES[phase].from}</span>
                  <span style={{ color: BIO_PHASES[phase].color }}>→</span>
                  <span className="rounded-xl px-3 py-2 text-forest" style={{ background: BIO_PHASES[phase].color }}>{BIO_PHASES[phase].to}</span>
                </p>
                <p className="mt-2 text-sm text-white/75">{BIO_PHASES[phase].text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {step === 2 && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" onClick={stove} className="rounded-full bg-flame px-6 py-3 text-sm font-bold text-ink transition hover:brightness-110">{sim.stove ? "Apagar o fogão" : "🔥 Acender o fogão"}</button>
            <p className="text-sm text-white/70">Composto principalmente de metano (CH₄) e gás carbônico (CO₂).</p>
          </div>
        )}

        {step === 3 && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" onClick={tap} className="rounded-full bg-leaf px-6 py-3 text-sm font-bold text-forest transition hover:brightness-110">{sim.tap ? "Fechar a torneira" : "🚰 Abrir a torneira"}</button>
            <button type="button" onClick={water} className="rounded-full border-2 border-leaf px-6 py-2.5 text-sm font-bold transition hover:bg-leaf hover:text-forest">🌱 Regar a horta</button>
            <p className="text-sm text-white/70">Balde: {Math.round(sim.bucket)}%</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {complete && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="order-7 mt-4 rounded-3xl md:order-none bg-flame px-5 py-4 text-center font-bold text-forest">
            🎉 Ciclo completo! O que era resíduo virou energia e nutriente.
          </motion.div>
        )}
      </AnimatePresence>
      <p className="order-8 mt-3 text-center text-[11px] text-white/50 md:order-none">Simulação ilustrativa com tempo acelerado. Os percentuais não representam medições do equipamento.</p>

      {flights.map((f) => (
        <motion.span key={f.key} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-30 -ml-5 -mt-5 text-4xl"
          initial={{ x: f.x, y: f.y, rotate: 0 }}
          animate={{ x: [f.x, (f.x + f.tx) / 2, f.tx], y: [f.y, Math.min(f.y, f.ty) - 110, f.ty], rotate: 360, scale: [1, 1.3, f.ok ? 0.5 : 1] }}
          transition={{ duration: 0.7, ease: "easeInOut" }}>{f.icon}</motion.span>
      ))}
    </div>
  );
}
