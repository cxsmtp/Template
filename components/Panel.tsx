import Link from "next/link";

export function PanelHeader({
  crumbs,
  right,
}: {
  crumbs: { label: string; href?: string; accent?: boolean }[];
  right?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between border-b border-line bg-bg-panel/80 px-4 py-2.5 text-[11px] tracking-widest">
      <div className="flex items-center gap-2 text-ink-dim">
        {crumbs.map((c, i) => (
          <span key={i} className="flex items-center gap-2">
            {i > 0 && <span className="text-ink-mute">//</span>}
            {c.href ? (
              <Link
                href={c.href}
                className={c.accent ? "text-accent" : "hover:text-accent"}
              >
                {c.label}
              </Link>
            ) : (
              <span className={c.accent ? "text-accent glow-text" : ""}>{c.label}</span>
            )}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3 text-ink-dim">{right}</div>
    </div>
  );
}

export function Panel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`panel ${className}`}>
      <span className="corner-tl" />
      <span className="corner-tr" />
      <span className="corner-bl" />
      <span className="corner-br" />
      {children}
    </section>
  );
}

export function SectionLabel({
  index,
  title,
  meta,
}: {
  index: string;
  title: string;
  meta?: string;
}) {
  return (
    <div className="flex items-end justify-between border-b border-line pb-2 mb-4">
      <div className="flex items-baseline gap-3">
        <span className="text-accent text-[11px] tracking-widest">{index}</span>
        <h2 className="text-sm tracking-[0.18em] uppercase text-ink">{title}</h2>
      </div>
      {meta && <span className="label">{meta}</span>}
    </div>
  );
}
