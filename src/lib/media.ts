// Todas as mídias passam por aqui: local (/public/media) ou Supabase Storage via env.
const base = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL ?? "").replace(/\/+$/, "");

export function media(path: string): string {
  const clean = path.replace(/^\/+/, "");
  return base ? `${base}/${clean}` : `/media/${clean}`;
}

export const brand = (file: string) => `/brand/${file}`;

export const GUARDIOES_URL = process.env.NEXT_PUBLIC_GUARDIOES_URL || "https://guardioes-amazonia-b.vercel.app/";
const waNumber = (process.env.NEXT_PUBLIC_WHATSAPP || "5592984225757").replace(/\D/g, "");
export const WHATSAPP_URL = `https://wa.me/${waNumber}?text=${encodeURIComponent("Olá! Vim pela página Escolas do Futuro e gostaria de conversar sobre parceria.")}`;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
