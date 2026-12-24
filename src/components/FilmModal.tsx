"use client";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/Icon";

/** Modal acessível para vídeos (foco preso, ESC fecha, devolve o foco). */
export function FilmModal({ open, onClose, src, poster, title, vertical }: { open: boolean; onClose: () => void; src: string; poster?: string; title: string; vertical?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) { d.showModal(); video.current?.play().catch(() => {}); }
    if (!open && d.open) { video.current?.pause(); d.close(); }
  }, [open]);

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label={title}
      className="m-auto w-[min(96vw,1100px)] max-h-[94vh] rounded-2xl bg-black p-0 text-white backdrop:bg-forest/90 backdrop:backdrop-blur-sm">
      <div className="relative">
        <button type="button" onClick={onClose} aria-label="Fechar vídeo" className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/60 text-white backdrop-blur hover:bg-black/80"><Icon name="close" /></button>
        {open && (
          <video ref={video} src={src} poster={poster} controls playsInline preload="metadata"
            className={`mx-auto block w-full bg-black ${vertical ? "max-h-[90vh] max-w-[min(100%,52vh)]" : "max-h-[86vh]"}`}>
            Seu navegador não reproduz este vídeo.
          </video>
        )}
        <p className="px-5 py-3 text-sm text-white/70">{title}</p>
      </div>
    </dialog>
  );
}
