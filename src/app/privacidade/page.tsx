import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Política de Privacidade", robots: { index: true, follow: true }, alternates: { canonical: "/privacidade" } };

export default function Privacidade() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-24 sm:py-32">
      <Link href="/" className="text-sm font-bold text-forest-3 hover:underline">← Voltar ao Escolas do Futuro</Link>
      <h1 className="mt-6 text-4xl font-extrabold text-forest">Política de Privacidade</h1>
      <p className="mt-2 text-sm text-muted">Versão preliminar para revisão jurídica da Amazônia B e do Instituto Ecoleta.</p>
      <div className="mt-8 space-y-6 leading-relaxed text-ink/85 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-forest">
        <p>Esta página explica como tratamos os dados pessoais coletados neste site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
        <h2>Quais dados coletamos</h2>
        <p>Apenas os informados no formulário de parceria: nome, empresa, e-mail profissional, telefone (opcional) e interesse. Registramos também a data do consentimento.</p>
        <h2>Para que usamos</h2>
        <p>Para entrar em contato comercial sobre o projeto Escolas do Futuro e apresentar oportunidades de parceria. Não vendemos nem compartilhamos seus dados para outras finalidades.</p>
        <h2>Base legal</h2>
        <p>Consentimento (art. 7º, I) e procedimentos preliminares relacionados a contrato a pedido do titular (art. 7º, V).</p>
        <h2>Com quem compartilhamos</h2>
        <p>Com a equipe comercial da Amazônia B e com os provedores de infraestrutura necessários para operar este site e armazenar os contatos.</p>
        <h2>Por quanto tempo guardamos</h2>
        <p>Pelo tempo necessário para o contato comercial ou até você solicitar a exclusão.</p>
        <h2>Seus direitos</h2>
        <p>Você pode solicitar confirmação, acesso, correção, anonimização, portabilidade, informação sobre compartilhamento e a exclusão dos seus dados, ou revogar o consentimento, a qualquer momento, pelo canal de contato oficial da Amazônia B.</p>
        <h2>Cookies e métricas</h2>
        <p>Este site não utiliza cookies de rastreamento nem scripts de publicidade de terceiros.</p>
      </div>
    </main>
  );
}
