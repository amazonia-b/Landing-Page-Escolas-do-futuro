// Projeta o GeoJSON do Amazonas e dos 4 municípios (IBGE) em paths SVG.
// Uso: node scripts/build-map.mjs <am.geojson> <dir com mun-<chave>.geojson>
import { readFileSync, writeFileSync } from "node:fs";
const rd = (f) => JSON.parse(readFileSync(f, "utf8"));
const polysOf = (gj) => (gj.features ? gj.features.map((f) => f.geometry) : [gj.geometry ?? gj]).flatMap((g) => (g.type === "Polygon" ? [g.coordinates] : g.coordinates));
const am = polysOf(rd(process.argv[2]));
let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
am.flat(2).forEach(([x, y]) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); });
const W = 1000, k = W / (maxX - minX), H = (maxY - minY) * k;
const P = ([x, y]) => [(x - minX) * k, (maxY - y) * k];
const f = (n) => n.toFixed(1);
const toD = (polys) => polys.map((rings) => rings.map((r) => "M" + r.map((p, i) => { const [a, b] = P(p); return (i ? "L" : "") + f(a) + " " + f(b); }).join("") + "Z").join("")).join("");
const cities = { manaus: [-60.0217, -3.119], rioPretoDaEva: [-59.6989, -2.6989], itapiranga: [-58.02, -2.745], silves: [-58.21, -2.84] };
const pts = Object.fromEntries(Object.entries(cities).map(([n, c]) => { const [a, b] = P(c); return [n, { x: +f(a), y: +f(b) }]; }));
const muni = Object.fromEntries(Object.keys(cities).map((n) => [n, toD(polysOf(rd(`${process.argv[3]}/mun-${n}.geojson`)))]));
writeFileSync("src/content/amazonas-map.ts", `// Gerado por scripts/build-map.mjs a partir das malhas do IBGE. Não editar à mão.\nexport const AMAZONAS_VIEWBOX = "0 0 ${W} ${f(H)}";\nexport const AMAZONAS_PATH = ${JSON.stringify(toD(am))};\nexport const CITY_POINTS = ${JSON.stringify(pts, null, 2)} as const;\nexport const MUNICIPALITY_PATHS = ${JSON.stringify(muni)} as const;\n`);
console.log(pts);
