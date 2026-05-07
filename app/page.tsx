import { Panel, PanelHeader, SectionLabel } from "@/components/Panel";
import HeroVisual from "@/components/HeroVisual";

export default function HomePage() {
  return (
    <Panel>
      <PanelHeader
        crumbs={[
          { label: "HOME_OS_V1", accent: true },
          { label: "ARCHITECT_OS" },
        ]}
        right={
          <>
            <span>HELP</span>
            <span>FULLSCREEN</span>
            <span className="border border-accent/60 text-accent px-2 py-0.5">CONNECT</span>
          </>
        }
      />

      {/* HERO */}
      <div className="grid md:grid-cols-2 gap-0 border-b border-line">
        <div className="relative p-8 md:p-12 flex flex-col justify-between min-h-[520px]">
          <div>
            <div className="label mb-6">[ SYSTEM_BOOT ]</div>
            <p className="text-ink-dim text-sm mb-2">
              <span className="text-ink">USERNAME:</span>{" "}
              <span className="text-accent">DIGITAL_ARCHITECT_042</span>{" "}
              <span className="text-ink-mute">// READY FOR THE NEXT PROTOCOL.</span>
            </p>
            <p className="text-ink-dim text-sm mb-10 max-w-xl leading-relaxed">
              <span className="text-accent">›</span> Deploying scalable solutions at
              the intersection of high-frequency data and resilient
              user experience. Specializing in secure, resilient systems for
              high-throughput environments.
            </p>
          </div>

          <div>
            <h1 className="text-4xl md:text-5xl font-light tracking-tight text-ink mb-1">
              Architect of <span className="text-accent glow-text">Resilient</span>
            </h1>
            <h1 className="text-4xl md:text-5xl font-light tracking-tight text-ink mb-8">
              Digital Systems<span className="text-accent">.</span>
            </h1>
            <div className="flex flex-wrap gap-3">
              <button className="btn-accent">
                <span>›</span> INITIATE_PROJECT
              </button>
              <button className="btn-ghost">VIEW_ARCHITECTURE</button>
            </div>
          </div>

          <div className="absolute top-3 left-3 label">/// HERO</div>
        </div>

        <div className="relative border-l border-line bg-bg-elev min-h-[520px]">
          <HeroVisual />
          <div className="absolute top-3 right-3 label">/// VIS_001</div>
          <div className="absolute bottom-3 left-3 label">FRAGMENT_ARRAY_07</div>
          <div className="absolute bottom-3 right-3 label">RENDER//OK</div>
        </div>
      </div>

      {/* STATS STRIP */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-line">
        {[
          { k: "01", v: "SYSTEMS_DEPLOYED", n: "47" },
          { k: "02", v: "YEARS_IN_PRACTICE", n: "12" },
          { k: "03", v: "OPEN_SOURCE_REPOS", n: "23" },
          { k: "04", v: "PROTOCOLS_AUTHORED", n: "06" },
        ].map((s) => (
          <div
            key={s.k}
            className="px-5 py-4 border-r border-line last:border-r-0 flex items-center justify-between"
          >
            <div>
              <div className="text-accent text-[10px] tracking-widest">{s.k}.</div>
              <div className="text-ink text-sm tracking-widest mt-1">{s.v}</div>
            </div>
            <div className="text-2xl font-light text-accent glow-text">{s.n}</div>
          </div>
        ))}
      </div>

      {/* LATEST THINKING */}
      <div className="p-5 md:p-8 border-b border-line">
        <SectionLabel index="// 02" title="LATEST_THINKING" meta="ARTICLES // LOGS // SELECTED_PROJECTS" />

        <div className="grid md:grid-cols-2 gap-5">
          {/* feature card */}
          <article className="border border-line bg-bg-elev relative overflow-hidden min-h-[260px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(0,229,209,0.18),transparent_60%)]" />
            <svg viewBox="0 0 200 120" className="absolute inset-0 w-full h-full opacity-60">
              {Array.from({ length: 60 }).map((_, i) => {
                const x = ((i * 17) % 200);
                const y = ((i * 23) % 120);
                return <circle key={i} cx={x} cy={y} r={1} fill="#00e5d1" opacity={0.3 + (i % 4) * 0.15} />;
              })}
            </svg>
            <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-bg-panel via-bg-panel/90 to-transparent">
              <div className="label mb-2">FEATURE_LOG</div>
              <h3 className="text-ink text-base mb-2">
                The Motivation of Performant Code as Art
              </h3>
              <p className="text-ink-dim text-xs leading-relaxed mb-3">
                Why striving costs to mean valuable lines writing it for the
                current ecosystem.
              </p>
              <a className="text-accent text-[11px] tracking-widest hover:underline">
                ACCESS_DATA →
              </a>
            </div>
          </article>

          {/* list cards */}
          <div className="flex flex-col gap-5">
            {[
              {
                tag: "RESEARCH_ENTRY",
                title: "Zero-Knowledge Architectures in Distributed Systems",
                body:
                  "Analyzing the shift from centralized authentication to leveraged identity protocols in the next decade of web infrastructure.",
              },
              {
                tag: "ANALYSIS",
                title: "Deconstructed AI: The Future of Neural Density",
                body:
                  "Exploring localized compute power for private ID deployments.",
              },
            ].map((c) => (
              <article key={c.title} className="border border-line bg-bg-elev p-5 hover:border-accent/40 transition-colors">
                <div className="label mb-2">{c.tag}</div>
                <h3 className="text-ink text-base mb-2">{c.title}</h3>
                <p className="text-ink-dim text-xs leading-relaxed mb-3">{c.body}</p>
                <a className="text-accent text-[11px] tracking-widest hover:underline">
                  ACCESS_DATA →
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* TERMINAL */}
      <div className="p-5 md:p-8">
        <SectionLabel index="// 03" title="TERMINAL_DUMP" meta="OPERATING_PRINCIPLES" />
        <div className="border border-line bg-[#0b0e10]">
          <div className="flex items-center gap-2 px-3 py-2 border-b border-line">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            <span className="ml-3 text-[10px] text-ink-mute tracking-widest">
              architect@os ~ /principles
            </span>
          </div>
          <pre className="p-5 text-[12px] leading-7 text-ink-dim font-mono">
{`operator@architect_os:~$ `}<span className="text-accent">whoami</span>{`
Digital Architect // Systems Designer // Protocol Engineer

operator@architect_os:~$ `}<span className="text-accent">cat core_values.log</span>{`
   Pragmatism over speed.
   Privacy as a primary directive.
   Resilience rooted in function.
   Resilience by design.

operator@architect_os:~$ `}<span className="caret" />
          </pre>
        </div>
      </div>
    </Panel>
  );
}
