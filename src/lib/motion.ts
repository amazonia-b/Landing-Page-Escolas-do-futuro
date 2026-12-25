"use client";
import { useReducedMotion } from "framer-motion";
import { useSyncExternalStore } from "react";

const q = "(pointer: coarse)";
const subscribe = (cb: () => void) => { const m = window.matchMedia(q); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };
const useCoarse = () => useSyncExternalStore(subscribe, () => window.matchMedia(q).matches, () => false);

/** Animações LEVES (entrada de seções, títulos, números, hero): em celular/tablet rodam mesmo com "reduzir movimento" ligado, porque muitos aparelhos o ativam sem querer (economia de bateria). No desktop respeitam a preferência. */
export function useSoftReducedMotion(): boolean {
  const reduce = useReducedMotion();
  const coarse = useCoarse();
  return !!reduce && !coarse;
}

/** Efeitos de MOVIMENTO INTENSO (parallax, inclinação 3D, faixa de fotos): sempre respeitam a preferência do sistema. */
export const useStrictReducedMotion = () => !!useReducedMotion();
