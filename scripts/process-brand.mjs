// Gera logo colorida, logo branca (texto preto -> branco) e a régua de marcas em WebP.
import sharp from "sharp";
const [src, out] = process.argv.slice(2);
const logo = sharp(`${src}/logo.png`);
await logo.clone().resize({ width: 640 }).webp({ quality: 90, alphaQuality: 100 }).toFile(`${out}/logo.webp`);
const { data, info } = await logo.clone().resize({ width: 640 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  if (data[i] < 90 && data[i + 1] < 90 && data[i + 2] < 90) { data[i] = data[i + 1] = data[i + 2] = 255; }
}
await sharp(data, { raw: info }).webp({ quality: 90, alphaQuality: 100 }).toFile(`${out}/logo-branca.webp`);
await sharp(`${src}/logo.png`).resize({ width: 64 }).png().toFile(`${out}/icon.png`);
await sharp(`${src}/regua-h.png`).resize({ width: 1800 }).webp({ quality: 88 }).toFile(`${out}/regua-marcas.webp`);
console.log("ok");
