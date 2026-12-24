"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { NAV } from "@/content/data";
import { brand } from "@/lib/media";
import { Icon } from "@/components/ui/Icon";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const solid = scrolled || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "bg-white/90 shadow-[0_8px_30px_-18px_rgb(18_56_40/0.5)] backdrop-blur-xl" : "bg-transparent"}`}>
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-leaf via-flame to-flame-2" aria-hidden />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:h-[72px] sm:px-8">
        <a href="#topo" aria-label="Escolas do Futuro — início" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={brand(solid ? "logo.webp" : "logo-branca.webp")} alt="Escolas do Futuro" width={640} height={582} className="h-10 w-auto sm:h-12" />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {NAV.slice(0, -1).map((n) => {
            const on = active === n.href.slice(1);
            return (
              <a key={n.href} href={n.href} aria-current={on ? "true" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${solid ? (on ? "text-forest-2" : "text-ink/70 hover:text-forest-2") : on ? "text-white" : "text-white/75 hover:text-white"}`}>
                {n.label}
                {on && <motion.span layoutId="navdot" className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded bg-flame" />}
              </a>
            );
          })}
          <a href="#parceiro" className="ml-3 rounded-full bg-flame px-5 py-2.5 text-sm font-bold text-forest shadow-lg shadow-flame/30 transition hover:-translate-y-0.5 hover:bg-flame-2">Seja parceiro</a>
        </nav>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fechar menu" : "Abrir menu"}
          className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${solid ? "text-forest" : "text-white"}`}>
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      {open && (
        <motion.nav id="menu-mobile" aria-label="Menu móvel" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="border-t border-forest/10 bg-white px-5 pb-8 pt-4 lg:hidden">
          <ul className="grid gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-semibold text-forest hover:bg-mint">
                  {n.label}<Icon name="arrow" size={18} />
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>
      )}
    </header>
  );
}
