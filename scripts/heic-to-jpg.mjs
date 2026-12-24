// Converte HEIC/HEIF em JPG (o sharp pré-compilado não decodifica HEVC). Uso: node heic-to-jpg.mjs <pasta>
import convert from "heic-convert";
import { readdir, readFile, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
const dir = process.argv[2];
for (const f of await readdir(dir)) {
  if (!/\.heic$/i.test(f)) continue;
  const out = await convert({ buffer: await readFile(path.join(dir, f)), format: "JPEG", quality: 0.9 });
  await writeFile(path.join(dir, f.replace(/\.heic$/i, ".jpg")), Buffer.from(out));
  await unlink(path.join(dir, f));
  console.log("ok", f);
}
