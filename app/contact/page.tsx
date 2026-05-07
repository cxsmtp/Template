import { Panel, PanelHeader } from "@/components/Panel";

export default function ContactPage() {
  return (
    <Panel>
      <PanelHeader
        crumbs={[{ label: "CORE_OS_V1" }, { label: "CONTACT_CHANNEL", accent: true }]}
        right={<span className="border border-accent/60 text-accent px-2 py-0.5">SECURE</span>}
      />
      <div className="p-8 md:p-12 grid md:grid-cols-2 gap-8">
        <div>
          <div className="label mb-3">// 01 CHANNEL</div>
          <h1 className="text-3xl text-ink mb-4">
            Open a <span className="text-accent">protocol</span>.
          </h1>
          <p className="text-ink-dim text-sm leading-relaxed mb-6 max-w-md">
            For collaboration, technical advisory, or research partnerships —
            transmit a payload below. Encrypted channels available on request.
          </p>
          <ul className="space-y-2 text-sm">
            <li><span className="label mr-3">MAIL</span><span className="text-accent">operator@architect.os</span></li>
            <li><span className="label mr-3">PGP</span><span className="text-ink">0xA1B2 C3D4 E5F6 0789</span></li>
            <li><span className="label mr-3">NET</span><span className="text-ink">@architect_042</span></li>
          </ul>
        </div>
        <form className="border border-line bg-bg-elev p-6 space-y-4">
          <div>
            <div className="label mb-1">HANDLE</div>
            <input className="w-full bg-transparent border border-line focus:border-accent outline-none px-3 py-2 text-sm text-ink" placeholder="operator@…" />
          </div>
          <div>
            <div className="label mb-1">PROTOCOL</div>
            <select className="w-full bg-transparent border border-line focus:border-accent outline-none px-3 py-2 text-sm text-ink">
              <option className="bg-bg-panel">COLLAB_INQUIRY</option>
              <option className="bg-bg-panel">ADVISORY</option>
              <option className="bg-bg-panel">SPEAKING</option>
              <option className="bg-bg-panel">OTHER</option>
            </select>
          </div>
          <div>
            <div className="label mb-1">PAYLOAD</div>
            <textarea rows={5} className="w-full bg-transparent border border-line focus:border-accent outline-none px-3 py-2 text-sm text-ink resize-none" placeholder="› describe the signal…" />
          </div>
          <button type="button" className="btn-accent w-full justify-center">
            <span>›</span> TRANSMIT
          </button>
        </form>
      </div>
    </Panel>
  );
}
