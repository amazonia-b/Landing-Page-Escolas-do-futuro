// Uso: node scripts/optimize-images.mjs <pasta-origem> <pasta-destino> [prefixo]
// Converte JPG/PNG/HEIC em WebP (grande 1920px e miniatura 720px) e gera manifest.json com dimensoes.
import sharp from "sharp";
import { readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const [src, dst] = process.argv.slice(2);
if (!src || !dst) { console.error("uso: node optimize-images.mjs <origem> <destino>"); process.exit(1); }
await mkdir(dst, { recursive: true });
const files = (await readdir(src)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
const manifest = [];
for (const f of files) {
  const base = path.parse(f).name;
  const img = sharp(path.join(src, f), { failOn: "none" }).rotate();
  const big = await img.clone().resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 76 }).toFile(path.join(dst, `${base}.webp`));
  await img.clone().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 72 }).toFile(path.join(dst, `${base}-sm.webp`));
  manifest.push({ id: base, w: big.width, h: big.height, kb: Math.round(big.size / 1024) });
  console.log(base, big.width + "x" + big.height, Math.round(big.size / 1024) + "KB");
}
await writeFile(path.join(dst, "manifest.json"), JSON.stringify(manifest, null, 1));
