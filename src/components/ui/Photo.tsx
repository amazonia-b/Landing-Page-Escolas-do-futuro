import { media } from "@/lib/media";
import { PHOTO_DIMS } from "@/content/photo-dims";

/** Foto otimizada (WebP 1920 + miniatura 720). `fill` ocupa o contêiner pai (use object-cover). */
export function Photo({
  src, alt, fill, className = "", sizes = "(min-width:1024px) 50vw, 100vw", priority, style,
}: { src: string; alt: string; fill?: boolean; className?: string; sizes?: string; priority?: boolean; style?: React.CSSProperties }) {
  const [w, h] = PHOTO_DIMS[src] ?? [1600, 1067];
  const big = media(`${src}.webp`);
  const small = media(`${src}-sm.webp`);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={small}
      srcSet={`${small} 720w, ${big} 1920w`}
      sizes={sizes}
      alt={alt}
      width={w}
      height={h}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={`${fill ? "absolute inset-0 h-full w-full object-cover" : "h-auto w-full"} ${className}`}
      style={style}
    />
  );
}
