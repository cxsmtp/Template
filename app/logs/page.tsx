import { Panel, PanelHeader } from "@/components/Panel";
import ProjectArt from "@/components/ProjectArt";

const logs = [
  {
    id: "01",
    tag: "SYSTEM_LOG",
    date: "2026.04.28",
    title: "SYNTHETIC_CONSENSUS: THE FUTURE OF DAO COMMUNICATION",
    body:
      "Examining the divergence between traditional DAO structures and emerging synthetic consensus models powered by zero-knowledge aggregate proofs.",
    art: "particle-cloud" as const,
    accent: false,
  },
  {
    id: "02",
    tag: "RESEARCH",
    date: "2026.04.21",
    title: "OPTICAL_COMPUTERS: LATENCY BEYOND SILICON LIMITS",
    body:
      "A technical deep-dive into the photonic-based architecture of the upcoming CUBE_NODE_03 and its implications for real-time edge processing.",
    art: "vector-cube" as const,
    accent: true,
  },
  {
    id: "03",
    tag: "ANALYSIS",
    date: "2026.04.14",
    title: "NEURAL TOPOLOGY: ENCRYPTED GLOBAL UPLINK",
    body:
      "Analyzing the resilience of cellular mesh networks against solar flare interference and targeted signal degradation protocols.",
    art: "ring" as const,
    accent: false,
  },
];

export default function LogsPage() {
  return (
    <Panel>
      <PanelHeader
        crumbs={[{ label: "CORE_OS_V1" }, { label: "ANALYTICAL_FEED", accent: true }]}
        right={
          <>
            <span>HELP</span>
            <span>FULLSCREEN</span>
            <span className="border border-accent/60 text-accent px-2 py-0.5">CONNECT</span>
          </>
        }
      />

      <div className="px-5 md:px-8 pt-6 pb-3">
        <div className="text-[11px] tracking-widest text-accent mb-2">
          // SYSTEM_INTAKE // ANALYTICAL_FEED_V2
        </div>
        <h2 className="text-sm tracking-[0.18em] uppercase text-ink mb-3">
          ARCHITECTURAL_LOGS
        </h2>
        <div className="flex flex-wrap gap-2 mb-2">
          <span className="tag tag-accent">// SYSTEM_DESIGN</span>
          <span className="tag">› ARTIFACT_RESEARCH_LOG</span>
          <span className="tag">› ANALYSIS</span>
        </div>
      </div>

      {/* feed */}
      <div className="px-5 md:px-8 pb-3 space-y-4">
        {logs.map((l) => (
          <article
            key={l.id}
            className={`grid grid-cols-12 gap-4 border ${
              l.accent ? "border-accent/50 bg-accent/[0.03]" : "border-line"
            } bg-bg-elev p-4`}
          >
            <div className="col-span-12 md:col-span-3 aspect-[3/2] md:aspect-auto md:min-h-[120px] relative overflow-hidden border border-line">
              <ProjectArt variant={l.art} />
            </div>
            <div className="col-span-12 md:col-span-9 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className={`tag ${l.accent ? "tag-accent" : ""}`}>{l.tag}</span>
                  <span className="label">{l.date}</span>
                </div>
                <span className="label text-accent">VIEW_ENTRY</span>
              </div>
              <h3
                className={`text-sm md:text-base mb-2 tracking-wide ${
                  l.accent ? "text-accent glow-text" : "text-ink"
                }`}
              >
                {l.title}
              </h3>
              <p className="text-ink-dim text-xs leading-relaxed flex-1">{l.body}</p>
              <div className="flex items-center gap-4 mt-3 text-[10px] tracking-widest text-ink-mute">
                <span>◐ 14 MIN</span>
                <span>≈ 1.2K READS</span>
              </div>
            </div>
          </article>
        ))}

        <div className="flex items-center justify-center pt-2 pb-2">
          <button className="btn-accent">
            <span>›</span> ITER_ARCHIVE_LOAD
          </button>
        </div>
      </div>

      <div className="border-t border-line px-5 md:px-8 py-3 flex items-center justify-between text-[11px] tracking-widest text-ink-dim">
        <div>
          <span>WTEXT_03</span>
          <span className="ml-3 text-ink-mute">// ANALYTICAL_FEED // V2</span>
        </div>
        <div className="flex items-center gap-3">
          <span>RSS_FEED</span>
          <span>SUBSCRIBE</span>
          <span className="text-accent">› SYNC_NODE</span>
        </div>
      </div>
    </Panel>
  );
}
