import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap", weight: ["600", "700", "800"] });

const site = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
const title = "Escolas do Futuro | A escola como laboratório vivo da transformação sustentável";
const description = "Educação, inovação e energia renovável para transformar resíduos em oportunidades de aprendizagem na Amazônia. Biodigestores em escolas públicas, resultados 2026 e expansão 2027.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title, description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", siteName: "Escolas do Futuro", title, description, url: "/", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Escolas do Futuro: estudantes ao lado do biodigestor" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  icons: { icon: "/brand/icon.png", apple: "/brand/icon.png" },
};
export const viewport: Viewport = { themeColor: "#123828", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <a href="#sobre" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-flame focus:px-5 focus:py-3 focus:font-bold focus:text-forest">Pular para o conteúdo</a>
        {children}
      </body>
    </html>
  );
}
