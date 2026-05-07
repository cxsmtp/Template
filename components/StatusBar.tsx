"use client";

import { useEffect, useState } from "react";

export default function StatusBar() {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const pad = (n: number) => n.toString().padStart(2, "0");
      setNow(
        `${d.getUTCFullYear()}.${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())} ${pad(
          d.getUTCHours()
        )}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} UTC`
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="border-t border-line bg-bg-panel text-[10px] tracking-widest text-ink-dim">
      <div className="flex items-center justify-between px-4 py-1.5">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_#00e5d1]" />
            ONLINE
          </span>
          <span>NODE_07</span>
          <span>LAT_42ms</span>
        </div>
        <div className="flex items-center gap-4">
          <span>SYS_OK</span>
          <span className="text-accent">{now}</span>
        </div>
      </div>
    </div>
  );
}
