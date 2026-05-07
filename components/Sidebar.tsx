"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/", label: "HOME", code: "01" },
  { href: "/projects", label: "PROJECTS", code: "02" },
  { href: "/logs", label: "LOGS", code: "03" },
  { href: "/about", label: "ABOUT", code: "04" },
  { href: "/contact", label: "CONTACT", code: "05" },
];

function Icon({ name }: { name: string }) {
  const common = "w-4 h-4";
  switch (name) {
    case "/":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} stroke="currentColor" strokeWidth="1.5">
          <path d="M3 11l9-7 9 7" />
          <path d="M5 10v10h14V10" />
        </svg>
      );
    case "/projects":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="4" width="18" height="14" rx="1" />
          <path d="M3 8h18" />
        </svg>
      );
    case "/logs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} stroke="currentColor" strokeWidth="1.5">
          <path d="M5 4h14v16H5z" />
          <path d="M8 8h8M8 12h8M8 16h5" />
        </svg>
      );
    case "/about":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="8" r="3" />
          <path d="M5 21c0-4 3-6 7-6s7 2 7 6" />
        </svg>
      );
    case "/contact":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="5" width="18" height="14" rx="1" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-12 md:w-14 shrink-0 border-r border-line bg-bg-panel flex flex-col items-center py-4 gap-1">
      <div className="text-accent text-[10px] tracking-widest mb-3">A//</div>
      {nav.map((n) => {
        const active = pathname === n.href;
        return (
          <Link
            key={n.href}
            href={n.href}
            title={n.label}
            className={`relative w-9 h-9 flex items-center justify-center transition-colors ${
              active
                ? "text-accent border border-accent/60 bg-accent/5"
                : "text-ink-dim hover:text-accent border border-transparent"
            }`}
          >
            <Icon name={n.href} />
            {active && <span className="absolute -left-[1px] top-1 bottom-1 w-[2px] bg-accent" />}
          </Link>
        );
      })}
      <div className="flex-1" />
      <div className="text-ink-mute text-[9px] tracking-widest rotate-180" style={{ writingMode: "vertical-rl" }}>
        v1.0.0
      </div>
    </aside>
  );
}
