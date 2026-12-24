import { Header } from "@/components/Header";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { PhotoMarquee } from "@/components/ui/PhotoMarquee";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { Hero } from "@/components/sections/Hero";
import { Purpose } from "@/components/sections/Purpose";
import { GlobalContext } from "@/components/sections/GlobalContext";
import { About } from "@/components/sections/About";
import { Dashboard } from "@/components/sections/Dashboard";
import { Territory } from "@/components/sections/Territory";
import { Biodigester } from "@/components/sections/Biodigester";
import { LivingLab } from "@/components/sections/LivingLab";
import { Schools } from "@/components/sections/Schools";
import { Editions } from "@/components/sections/Editions";
import { Gallery } from "@/components/sections/Gallery";
import { Press } from "@/components/sections/Press";
import { Alignment } from "@/components/sections/Alignment";
import { Expansion } from "@/components/sections/Expansion";
import { Partner } from "@/components/sections/Partner";
import { loadMetrics } from "@/lib/indicators";

export const revalidate = 300;

export default async function Home() {
  const metrics = await loadMetrics();
  return (
    <>
      <ScrollProgress />
      <Header />
      <main id="conteudo">
        <Hero />
        <Purpose />
        <GlobalContext />
        <About />
        <Dashboard metrics={metrics} />
        <Territory />
        <Biodigester />
        <LivingLab />
        <Schools />
        <PhotoMarquee />
        <Editions />
        <Gallery />
        <Press />
        <Alignment />
        <Expansion />
        <Partner />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
