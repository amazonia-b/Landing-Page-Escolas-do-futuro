"use client";
import { useRef } from "react";
import { useReducedMotion } from "framer-motion";

/** Inclinação 3D que segue o mouse, com brilho (glare). Só em dispositivos com mouse; desligado com movimento reduzido. */
export function Tilt({ children, className = "", max = 7 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduce || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * max).toFixed(2)}deg) rotateY(${((px - 0.5) * max * 1.4).toFixed(2)}deg) scale(1.02)`;
    el.style.setProperty("--gx", `${(px * 100).toFixed(0)}%`);
    el.style.setProperty("--gy", `${(py * 100).toFixed(0)}%`);
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`group/tilt relative h-full transition-transform duration-200 ease-out will-change-transform ${className}`}>
      {children}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100" style={{ background: "radial-gradient(420px circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,.22), transparent 60%)" }} />
    </div>
  );
}
