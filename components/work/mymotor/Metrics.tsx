"use client";

import { useState } from "react";

// Sequential single-hue ramp (light -> dark), a funnel is magnitude, not identity.
const FUNNEL = [
  { stage: "Map viewed", event: "map_viewed", note: "Logged when the discovery map opens.", w: 100, fill: "#e8a9b8", dark: true },
  { stage: "Pin selected", event: "pin_selected", note: "A charger's detail is opened.", w: 84, fill: "#e8506f", dark: false },
  { stage: "Session set up", event: "session_setup", note: "Gun, vehicle, and amount chosen.", w: 66, fill: "#c9405d", dark: false },
  { stage: "Charge started", event: "session_started", note: "The live session begins.", w: 50, fill: "#9b2d4f", dark: false },
  { stage: "Session complete", event: "session_completed", note: "Summary, invoice, and feedback.", w: 38, fill: "#7a2440", dark: false },
];

const IMPACT = [
  { head: "A weekly ritual", body: "A high-frequency reason for the highest-priority segment, EV owners, to return, turning infrequent admin into habit." },
  { head: "Two questions, answered", body: "Built around availability and compatible speed, the anxiety the market's existing apps had left unresolved." },
  { head: "One coherent module", body: "Shipped complete, with the wallet, history, network directory, and onboarding that make a feature feel finished." },
  { head: "The loop, closed", body: "Measurement designed in from the start meant improving against real behaviour rather than opinion." },
];

export default function Metrics() {
  const [active, setActive] = useState(0);
  const a = FUNNEL[active];

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* instrumented funnel */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-ink/55">The instrumented funnel</span>
        <p className="mt-2 text-[13px] leading-relaxed text-ink/55">
          Analytics events were annotated into the design at handoff, so the funnel was legible from day one.
        </p>

        <div className="mt-6 flex flex-col items-center gap-1.5">
          {FUNNEL.map((f, i) => (
            <button
              key={f.event}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              style={{ width: `${f.w}%`, background: f.fill }}
              className={`flex h-11 items-center justify-center rounded-md px-3 font-sans text-[12px] font-semibold uppercase tracking-[0.08em] transition-all duration-300 ${
                f.dark ? "text-wine-900" : "text-white"
              } ${active === i ? "scale-[1.015] shadow-[0_0_24px_rgba(232,80,111,0.35)]" : "opacity-80"}`}
            >
              {f.stage}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-white/10 bg-black/25 px-4 py-3">
          <code className="font-sans text-[12px] text-rouge-soft">{a.event}</code>
          <span className="ml-2 text-[13px] text-ink/60">{a.note}</span>
        </div>
        <p className="mt-3 font-sans text-[10.5px] italic text-ink/40">
          Illustrative shape. Because this shipped in a live product, the specific numbers stay qualitative.
        </p>
      </div>

      {/* qualitative impact */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {IMPACT.map((m) => (
          <div key={m.head} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <span className="mb-3 h-0.5 w-8 rounded-full bg-rouge" />
            <h3 className="font-serif text-[19px] leading-tight text-ink">{m.head}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-ink/60">{m.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
