import { brand, GUARDIOES_URL } from "@/lib/media";
import { NAV } from "@/content/data";

export function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={brand("logo-branca.webp")} alt="Escolas do Futuro" width={640} height={582} loading="lazy" className="h-20 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">Escolas do Futuro | Amazônia B e Instituto Ecoleta. Uma escola. Novas possibilidades. Um futuro sustentável.</p>
        </div>
        <nav aria-label="Rodapé"><p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">Navegação</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">{NAV.map((n) => <li key={n.href}><a href={n.href} className="text-white/80 hover:text-flame">{n.label}</a></li>)}</ul></nav>
        <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">Institucional</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="/privacidade" className="text-white/80 hover:text-flame">Política de privacidade</a></li>
            <li><a href="#midia" className="text-white/80 hover:text-flame">Imprensa</a></li>
            {GUARDIOES_URL && <li><a href={GUARDIOES_URL} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-flame">Guardiões da Amazônia</a></li>}
          </ul></div>
      </div>
      <div className="border-t border-white/10 bg-white py-6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={brand("regua-marcas.webp")} alt="Régua de marcas: patrocínio Eneva; apoio Amazônia B e IEL; realização Instituto Ecoleta; Ministério do Meio Ambiente e Mudança do Clima; Governo do Brasil" width={1800} height={176} loading="lazy" className="mx-auto h-auto w-full max-w-4xl" />
        </div>
      </div>
      <p className="bg-forest py-5 text-center text-xs text-white/50">© 2026 Escolas do Futuro · Amazônia B e Instituto Ecoleta. Dados registrados pelo projeto.</p>
    </footer>
  );
}
