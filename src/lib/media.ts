// Todas as mídias passam por aqui: local (/public/media) ou Supabase Storage via env.
const base = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL ?? "").replace(/\/+$/, "");

export function media(path: string): string {
  const clean = path.replace(/^\/+/, "");
  return base ? `${base}/${clean}` : `/media/${clean}`;
}

export const brand = (file: string) => `/brand/${file}`;

export const GUARDIOES_URL = process.env.NEXT_PUBLIC_GUARDIOES_URL || "";
export const WHATSAPP_URL = process.env.NEXT_PUBLIC_WHATSAPP_URL || "";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
