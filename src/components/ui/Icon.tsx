import type { SVGProps } from "react";

const paths: Record<string, React.ReactNode> = {
  waste: <><path d="M4 7h16l-1.2 12.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8L4 7Z" /><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 7h18M10 11v6M14 11v6" /></>,
  plate: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="M2 4v6a2 2 0 0 0 2 2M4 4v16M22 4c-1.5 0-3 2-3 5v3h3v8" /></>,
  cloud: <><path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.2 4.2 0 0 1-.5 8.5H7Z" /><path d="M9 21v-1.5M13 21v-1.5M17 21v-1.5" /></>,
  school: <><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5M22 9v6" /></>,
  recycle: <><path d="M7 19H4l2-3.5M4 19l3.5-6M17 4l3 5.2h-3.7M20 9.2 15.5 7M12 21.5l2.8-4.8H10M14.8 16.7 12 12" /><path d="M10 4.2 7.5 8.5 4 7.2" /></>,
  flame: <path d="M12 2c1 3.5-1.5 5-3 7.5-1.4 2.3-.6 4.5 1 5.5-.2-1.7.8-2.6 1.7-3.5C13.8 10.5 14 9 13.5 7.5c3 1.7 5.5 4.6 5.5 8A7 7 0 0 1 5 15.5C5 11 8.5 9 9 5c1.2.8 1.6 1.7 1.7 2.7C11.6 6 12 4 12 2Z" />,
  sprout: <><path d="M12 21v-8M12 13c0-4 3-6 7-6 0 4-3 6-7 6ZM12 15c0-3.2-2.4-5-6-5 0 3.4 2.4 5 6 5Z" /></>,
  atom: <><circle cx="12" cy="12" r="1.6" /><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /></>,
  wrench: <path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z" />,
  book: <><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" /><path d="M4 19a2 2 0 0 0 2 2h13v-2" /></>,
  chart: <><path d="M4 20V4M4 20h16" /><path d="m7 15 4-4 3 3 5-6" /></>,
  factory: <><path d="M3 21V10l6 3V10l6 3V6h4a2 2 0 0 1 2 2v13H3Z" /><path d="M8 17h2M13 17h2M18 17h1" /></>,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  play: <path d="M7 4.5v15l13-7.5-13-7.5Z" fill="currentColor" />,
  pause: <><path d="M8 5v14M16 5v14" strokeWidth="3" /></>,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  ext: <path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  pin: <><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></>,
  check: <path d="m4 12.5 5 5L20 6.5" />,
  chevL: <path d="m15 5-7 7 7 7" />,
  chevR: <path d="m9 5 7 7-7 7" />,
  sound: <><path d="M4 9v6h4l5 4V5L8 9H4Z" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /></>,
  mute: <><path d="M4 9v6h4l5 4V5L8 9H4Z" /><path d="m17 9 5 6m0-6-5 6" /></>,
  shield: <path d="M12 3 4 6v6c0 4.5 3.2 8 8 9 4.8-1 8-4.5 8-9V6l-8-3Zm-3.5 9 2.5 2.5 4.5-5" />,
  whats: <path d="M20 12a8 8 0 0 1-11.9 7L4 20l1.1-4A8 8 0 1 1 20 12Zm-9.2-3c-.3 0-.8.2-1 .7-.2.5-.4 1.4.4 2.7s2 2.5 3.8 3.1c1.2.4 1.8.2 2.2-.1.4-.3.6-.9.5-1.3l-1.7-.9c-.3-.1-.5 0-.7.2l-.5.6c-1-.4-1.9-1.200-2.400-2.100l.5-.6c.1-.2.2-.4.1-.6L11.300 9.100c-.1-.1-.3-.1-.5-.1Z" />,
};

export function Icon({ name, size = 24, className, ...rest }: { name: string; size?: number } & Omit<SVGProps<SVGSVGElement>, "name">) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...rest}>
      {paths[name] ?? null}
    </svg>
  );
}
