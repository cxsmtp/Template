import { Panel, PanelHeader } from "@/components/Panel";

export default function AboutPage() {
  return (
    <Panel>
      <PanelHeader
        crumbs={[{ label: "CORE_OS_V1" }, { label: "ABOUT_OPERATOR", accent: true }]}
        right={<span className="border border-accent/60 text-accent px-2 py-0.5">CONNECT</span>}
      />
      <div className="p-8 md:p-12 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="label mb-4">// 01 PROFILE</div>
          <h1 className="text-3xl text-ink mb-4">
            Building <span className="text-accent">resilient</span> systems for the
            next protocol layer.
          </h1>
          <p className="text-ink-dim leading-relaxed text-sm mb-4">
            I design and operate distributed systems at the intersection of
            cryptography, high-frequency data, and human factors. My focus is
            on making complex infrastructure feel inevitable — predictable,
            observable, and tolerant of partial failure.
          </p>
          <p className="text-ink-dim leading-relaxed text-sm mb-4">
            Past work spans low-latency trading venues, zero-knowledge proof
            systems, and edge compute orchestration for adversarial network
            conditions. I publish notes, protocol drafts, and the occasional
            schematic in <span className="text-accent">/logs</span>.
          </p>
        </div>
        <div className="space-y-4">
          <div className="border border-line p-4">
            <div className="label mb-2">STACK</div>
            <div className="flex flex-wrap gap-2">
              {["Rust", "Go", "TypeScript", "Postgres", "Kafka", "WASM", "ZK", "K8s"].map((s) => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>
          </div>
          <div className="border border-line p-4">
            <div className="label mb-2">CURRENT</div>
            <p className="text-ink text-sm">› Designing CUBE_NODE_03</p>
            <p className="text-ink-dim text-xs mt-1">Photonic edge mesh, Q3 2026</p>
          </div>
          <div className="border border-line p-4">
            <div className="label mb-2">LOCATION</div>
            <p className="text-ink text-sm">NODE_07 // 51.5N, 0.1W</p>
          </div>
        </div>
      </div>
    </Panel>
  );
}
