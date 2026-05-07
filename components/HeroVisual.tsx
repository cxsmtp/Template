// Decorative particle/network visualization rendered as inline SVG so it
// works without external assets. Mirrors the cyan particle field in the
// hero of the reference screenshots.
export default function HeroVisual() {
  const points = Array.from({ length: 90 }, (_, i) => {
    const seed = i * 9301 + 49297;
    const rand = (n: number) => ((Math.sin(n) + 1) / 2);
    return {
      x: rand(seed) * 100,
      y: rand(seed * 2) * 100,
      r: 0.4 + rand(seed * 3) * 1.4,
      o: 0.3 + rand(seed * 4) * 0.7,
    };
  });

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_55%,rgba(0,229,209,0.18),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(0,120,140,0.25),transparent_50%)]" />
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.r}
            fill="#00e5d1"
            opacity={p.o}
          />
        ))}
        {points.slice(0, 30).map((p, i) => {
          const q = points[(i * 3) % points.length];
          return (
            <line
              key={`l${i}`}
              x1={p.x}
              y1={p.y}
              x2={q.x}
              y2={q.y}
              stroke="#00e5d1"
              strokeWidth="0.08"
              opacity="0.18"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 scanlines opacity-50" />
    </div>
  );
}
