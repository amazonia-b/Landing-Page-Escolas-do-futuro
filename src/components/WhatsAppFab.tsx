import { Icon } from "@/components/ui/Icon";
import { WHATSAPP_URL } from "@/lib/media";

export function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o time comercial pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-3 font-bold text-forest shadow-[0_10px_30px_-8px_rgba(0,0,0,.45)] transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
    >
      <Icon name="whats" size={24} />
      <span className="hidden sm:inline">Fale conosco</span>
    </a>
  );
}
