// Inline SVG decorative artwork for project cards on the portfolio.
// Each variant matches the look of a panel from the reference screenshots.
type Variant = "particle-cloud" | "topo-chart" | "geo-room" | "vector-cube" | "ring";

export default function ProjectArt({ variant }: { variant: Variant }) {
  switch (variant) {
    case "particle-cloud":
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <radialGradient id="pc" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00e5d1" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#00e5d1" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="100" cy="100" r="80" fill="url(#pc)" />
          {Array.from({ length: 220 }).map((_, i) => {
            const a = (i * 137.5) * (Math.PI / 180);
            const r = 6 + Math.sqrt(i) * 5;
            const x = 100 + Math.cos(a) * r;
            const y = 100 + Math.sin(a) * r;
            return <circle key={i} cx={x} cy={y} r="0.7" fill="#9be8df" opacity={0.5 + (i % 5) * 0.08} />;
          })}
        </svg>
      );
    case "topo-chart":
      return (
        <svg viewBox="0 0 200 120" className="w-full h-full">
          <g stroke="#1a2329" strokeWidth="0.4">
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 15} x2="200" y2={i * 15} />
            ))}
            {Array.from({ length: 14 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 15} y1="0" x2={i * 15} y2="120" />
            ))}
          </g>
          <path
            d="M0 90 L25 75 L50 80 L75 60 L100 70 L125 45 L150 55 L175 30 L200 35"
            fill="none"
            stroke="#00e5d1"
            strokeWidth="1.5"
          />
          <path
            d="M0 90 L25 75 L50 80 L75 60 L100 70 L125 45 L150 55 L175 30 L200 35 L200 120 L0 120 Z"
            fill="#00e5d1"
            opacity="0.12"
          />
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={i} cx={i * 25} cy={[90, 75, 80, 60, 70, 45, 55, 30, 35][i]} r="2" fill="#00e5d1" />
          ))}
        </svg>
      );
    case "geo-room":
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <linearGradient id="gr" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#0a1418" />
              <stop offset="100%" stopColor="#000" />
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill="url(#gr)" />
          {/* perspective floor lines */}
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1={100 - i * 30}
              y1="200"
              x2="100"
              y2="100"
              stroke="#0aa295"
              strokeWidth="0.4"
              opacity="0.6"
            />
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={`r${i}`}
              x1={100 + i * 30}
              y1="200"
              x2="100"
              y2="100"
              stroke="#0aa295"
              strokeWidth="0.4"
              opacity="0.6"
            />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line
              key={`hh${i}`}
              x1="0"
              y1={200 - i * 18}
              x2="200"
              y2={200 - i * 18}
              stroke="#0aa295"
              strokeWidth="0.3"
              opacity={0.6 - i * 0.08}
            />
          ))}
          <circle cx="100" cy="105" r="22" fill="#00e5d1" opacity="0.25" />
          <circle cx="100" cy="105" r="6" fill="#00fff0" />
        </svg>
      );
    case "vector-cube":
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <rect width="200" height="200" fill="#0a1416" />
          <g stroke="#00e5d1" strokeWidth="1.5" fill="none">
            <polygon points="100,40 160,75 160,140 100,175 40,140 40,75" />
            <polygon points="100,40 160,75 100,110 40,75" opacity="0.7" />
            <line x1="100" y1="110" x2="100" y2="175" opacity="0.7" />
            <line x1="40" y1="75" x2="100" y2="110" opacity="0.7" />
            <line x1="160" y1="75" x2="100" y2="110" opacity="0.7" />
          </g>
          <polygon points="100,40 160,75 100,110 40,75" fill="#00e5d1" opacity="0.18" />
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 200 120" className="w-full h-full">
          <defs>
            <radialGradient id="rg" cx="50%" cy="55%" r="60%">
              <stop offset="0%" stopColor="#00e5d1" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#00e5d1" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="200" height="120" fill="#0a1014" />
          <ellipse cx="100" cy="65" rx="70" ry="22" fill="url(#rg)" />
          <ellipse cx="100" cy="65" rx="70" ry="22" fill="none" stroke="#00e5d1" strokeWidth="0.6" />
          <ellipse cx="100" cy="65" rx="50" ry="15" fill="none" stroke="#00e5d1" strokeWidth="0.5" opacity="0.6" />
          <ellipse cx="100" cy="65" rx="30" ry="9" fill="none" stroke="#00e5d1" strokeWidth="0.4" opacity="0.4" />
          {Array.from({ length: 80 }).map((_, i) => {
            const a = (i / 80) * Math.PI * 2;
            const x = 100 + Math.cos(a) * 70;
            const y = 65 + Math.sin(a) * 22;
            return <circle key={i} cx={x} cy={y} r="0.8" fill="#9be8df" />;
          })}
        </svg>
      );
  }
}
