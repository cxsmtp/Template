import { Panel, PanelHeader } from "@/components/Panel";
import ProjectArt from "@/components/ProjectArt";

const projects = [
  {
    id: "01",
    code: "NEURAL_SHOWCASE_03",
    title: "NEURAL_INSTANCE_03",
    body:
      "A distributed autonomous defense system utilizing zero-knowledge proofs to secure edge compute nodes across hostile network environments.",
    tags: ["INFRASTRUCTURE", "SECURITY"],
    art: "particle-cloud" as const,
    featured: true,
  },
  {
    id: "02",
    code: "QUANT_LINK_09",
    title: "QUANT_LINK_09",
    body:
      "Real-time market intelligence system aggregating signal density across global venues.",
    tags: ["DATA", "FINTECH"],
    art: "topo-chart" as const,
  },
  {
    id: "03",
    code: "SYNAPTIC_2049",
    title: "SYNAPTIC_2049",
    body:
      "Spatially-aware compute mesh with autonomous failover and adaptive routing protocols.",
    tags: ["RESEARCH"],
    art: "geo-room" as const,
  },
  {
    id: "04",
    code: "VOID_HALL",
    title: "VOID_HALL",
    body:
      "Immersive operations console for distributed teams with low-latency telemetry.",
    tags: ["INTERFACE"],
    art: "geo-room" as const,
  },
  {
    id: "05",
    code: "VECTOR_FLUX",
    title: "VECTOR_FLUX",
    body:
      "Cryptographic primitive library focused on verifiable computation on resource-constrained devices.",
    tags: ["EXPERIMENTAL"],
    art: "vector-cube" as const,
    accent: true,
  },
];

export default function ProjectsPage() {
  return (
    <Panel>
      <PanelHeader
        crumbs={[{ label: "CORE_OS_V1" }, { label: "PORTFOLIO_V1", accent: true }]}
        right={
          <>
            <span>HELP</span>
            <span>FULLSCREEN</span>
            <span className="flex items-center gap-2 border border-line px-2 py-0.5">
              <span className="text-ink-mute">›</span> SEARCH_ARCHIVE
            </span>
            <span className="border border-accent/60 text-accent px-2 py-0.5">CONNECT</span>
          </>
        }
      />

      <div className="px-5 md:px-8 pt-6 pb-3">
        <div className="label mb-2">// 02</div>
        <h2 className="text-sm tracking-[0.18em] uppercase text-ink mb-2">
          TECHNICAL_PORTFOLIO
        </h2>
        <p className="text-ink-dim text-xs max-w-2xl leading-relaxed">
          A recursive selection of high-performance architecture, cryptographic
          protocols, and automated analytical frameworks for the next generation of
          digital infrastructure.
        </p>
      </div>

      {/* Project grid */}
      <div className="px-5 md:px-8 pb-8">
        <div className="grid grid-cols-12 gap-4">
          {/* Featured (large) */}
          <article className="col-span-12 md:col-span-7 border border-line bg-bg-elev relative">
            <div className="absolute top-2 left-3 label z-10">{projects[0].tags.join(" / ")}</div>
            <div className="absolute top-2 right-3 label text-accent z-10">VIEW_PROJECT</div>
            <div className="aspect-[16/10] relative overflow-hidden border-b border-line">
              <ProjectArt variant={projects[0].art} />
            </div>
            <div className="p-5">
              <h3 className="text-ink text-base mb-2">{projects[0].title}</h3>
              <p className="text-ink-dim text-xs leading-relaxed mb-4 max-w-xl">
                {projects[0].body}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {projects[0].tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
                <a className="text-accent text-[11px] tracking-widest hover:underline">
                  VIEW_PROJECT →
                </a>
              </div>
            </div>
          </article>

          {/* Right tall card */}
          <article className="col-span-12 md:col-span-5 border border-line bg-bg-elev flex flex-col">
            <div className="aspect-[16/10] relative overflow-hidden border-b border-line">
              <ProjectArt variant={projects[1].art} />
              <div className="absolute top-2 left-3 label">{projects[1].tags.join(" / ")}</div>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="text-ink text-sm mb-2">{projects[1].title}</h3>
              <p className="text-ink-dim text-xs leading-relaxed flex-1">{projects[1].body}</p>
              <div className="flex items-center justify-between mt-4">
                <div className="flex gap-2">
                  {projects[1].tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
                <a className="text-accent text-[11px] tracking-widest hover:underline">VIEW →</a>
              </div>
            </div>
          </article>

          {/* Bottom row of three */}
          {projects.slice(2).map((p) => (
            <article
              key={p.id}
              className={`col-span-12 md:col-span-4 border ${
                p.accent ? "border-accent/50 shadow-accent" : "border-line"
              } bg-bg-elev flex flex-col`}
            >
              <div className="aspect-[4/3] relative overflow-hidden border-b border-line">
                <ProjectArt variant={p.art} />
                <div className="absolute top-2 left-3 label">{p.code}</div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className={`text-sm mb-2 ${p.accent ? "text-accent" : "text-ink"}`}>{p.title}</h3>
                <p className="text-ink-dim text-xs leading-relaxed flex-1">{p.body}</p>
                <a className="mt-4 text-accent text-[11px] tracking-widest hover:underline self-start">
                  {p.accent ? "INITIATE_PROTOCOL →" : "VIEW →"}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="border-t border-line px-5 md:px-8 py-3 flex items-center justify-between text-[11px] tracking-widest text-ink-dim">
        <span>WTEXT_05</span>
        <span className="flex items-center gap-3">
          <span>05 / 12 ENTRIES</span>
          <span className="text-accent">› SEE_MORE</span>
        </span>
      </div>
    </Panel>
  );
}
