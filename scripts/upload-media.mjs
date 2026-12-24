// Envia public/media/** para o bucket "edf-media" do Supabase Storage.
// Uso:  SUPABASE_URL=https://xxx.supabase.co SUPABASE_SERVICE_ROLE_KEY=... node scripts/upload-media.mjs [--dry]
// Só toca no bucket edf-media. Não apaga nada: arquivos existentes são sobrescritos (upsert) pelo mesmo caminho.
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const dry = process.argv.includes("--dry");
const BUCKET = "edf-media";
if (!dry && (!url || !key)) { console.error("Defina SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY."); process.exit(1); }

const types = { ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".mp4": "video/mp4" };
async function* walk(dir) { for (const e of await readdir(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else yield p; } }

const root = "public/media";
let n = 0, bytes = 0;
for await (const file of walk(root)) {
  const type = types[path.extname(file).toLowerCase()];
  if (!type) continue; // ignora manifest.json etc.
  const rel = path.relative(root, file).split(path.sep).join("/");
  const size = (await stat(file)).size;
  if (size > 50 * 1024 * 1024) { console.warn("pulado (>50 MB):", rel); continue; }
  n++; bytes += size;
  if (dry) { console.log("[dry]", rel, (size / 1024).toFixed(0) + " KB"); continue; }
  const res = await fetch(`${url}/storage/v1/object/${BUCKET}/${rel}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, apikey: key, "Content-Type": type, "x-upsert": "true", "Cache-Control": "public, max-age=31536000, immutable" },
    body: await readFile(file),
  });
  if (!res.ok) { console.error("ERRO", rel, res.status, (await res.text()).slice(0, 120)); process.exitCode = 1; } else console.log("ok", rel);
}
console.log(`${n} arquivos, ${(bytes / 1048576).toFixed(1)} MB`);
console.log(`Depois defina NEXT_PUBLIC_MEDIA_BASE_URL=${url || "https://<projeto>.supabase.co"}/storage/v1/object/public/${BUCKET}`);
