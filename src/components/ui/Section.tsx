import { Reveal } from "./Reveal";
import { Words } from "./Words";

export function Section({ id, tone = "cream", children, className = "" }: { id?: string; tone?: "cream" | "white" | "forest" | "mint" | "sand"; children: React.ReactNode; className?: string }) {
  const tones = {
    cream: "bg-cream text-ink",
    white: "bg-white text-ink",
    mint: "bg-mint text-ink",
    sand: "bg-sand text-ink",
    forest: "bg-forest text-white grain relative isolate",
  };
  return (
    <section id={id} className={`relative overflow-hidden py-20 sm:py-28 ${tones[tone]} ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function Heading({ eyebrow, title, lead, dark, align = "left", className = "" }: { eyebrow?: string; title: React.ReactNode; lead?: React.ReactNode; dark?: boolean; align?: "left" | "center"; className?: string }) {
  return (
    <Reveal className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && (
        <p className={`mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${dark ? "text-leaf" : "text-forest-3"}`}>
          <span className={`h-px w-8 ${dark ? "bg-leaf" : "bg-forest-3"}`} />{eyebrow}
        </p>
      )}
      <h2 className={`text-balance text-3xl font-bold leading-[1.1] sm:text-5xl ${dark ? "text-white" : "text-forest"}`}>{typeof title === "string" ? <Words text={title} /> : title}</h2>
      {lead && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>{lead}</p>}
    </Reveal>
  );
}

export function ExtLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}
