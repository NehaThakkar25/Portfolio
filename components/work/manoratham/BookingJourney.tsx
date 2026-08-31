"use client";

import { useState } from "react";

// A light, four-stop journey from landing to booking. Tap through it, calm by
// design; this was a website, not a product flow.
const STOPS = [
  { n: "01", title: "Arrive", body: "A full-bleed hero sets the mood before a single word is read." },
  { n: "02", title: "Wander", body: "Scroll through interiors, landscape, and the villa's character." },
  { n: "03", title: "Choose a room", body: "Rooms shown as spaces to feel, not rows in a table." },
  { n: "04", title: "Reserve", body: "A booking that stays close at hand, never more than a tap away." },
];

export default function BookingJourney() {
  const [sel, setSel] = useState(0);

  return (
    <div>
      <p className="mb-5 text-center font-sans text-[11px] uppercase tracking-[0.2em] text-rouge-soft/70">
        Tap through the four moments
      </p>

      <div className="grid gap-3 sm:grid-cols-4">
        {STOPS.map((s, i) => {
          const current = i === sel;
          const done = i <= sel;
          return (
            <button
              key={s.n}
              onClick={() => setSel(i)}
              className="flex flex-col items-center rounded-2xl border p-5 text-center transition-all duration-300"
              style={{
                borderColor: current ? "rgba(232,80,111,0.5)" : "rgba(255,255,255,0.08)",
                background: current ? "rgba(232,80,111,0.07)" : "rgba(255,255,255,0.02)",
                boxShadow: current ? "0 0 26px rgba(232,80,111,0.18)" : "none",
              }}
            >
              <span
                className="grid h-[46px] w-[46px] place-items-center rounded-full border font-serif text-[14px] italic transition-all duration-300"
                style={{
                  borderColor: done ? "var(--color-rouge)" : "rgba(255,255,255,0.2)",
                  background: current ? "var(--color-rouge)" : done ? "rgba(232,80,111,0.15)" : "transparent",
                  color: current ? "#fff" : done ? "var(--color-rouge-soft)" : "rgba(244,236,239,0.55)",
                }}
              >
                {s.n}
              </span>
              <h4 className={`mt-3.5 font-serif text-[18px] transition-colors ${current ? "text-ink" : "text-ink/65"}`}>{s.title}</h4>
              <p className={`mt-2 text-[13px] leading-relaxed transition-colors ${current ? "text-ink/70" : "text-ink/40"}`}>{s.body}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
