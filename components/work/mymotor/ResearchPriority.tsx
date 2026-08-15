"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type Source = "all" | "competitor" | "user";

const SOURCES: { key: Source; label: string; note: string }[] = [
  { key: "all", label: "One picture", note: "Both streams cross-referenced and ordered into a single, prioritised view." },
  { key: "competitor", label: "Competitor sweep", note: "Every charging app catalogued by type; journeys walked; reviews mined for the emotional language underneath the star ratings." },
  { key: "user", label: "Real-user calls", note: "Actual phone calls with EV owners already in the app: how charging feels today, which apps they use, the one thing they wish someone would fix." },
];

type Finding = { text: string; src: "competitor" | "user"; priority: "major" | "minor" };

const FINDINGS: Finding[] = [
  { text: "Is a charger actually free right now?", src: "user", priority: "major" },
  { text: "Will it charge at my car's speed?", src: "user", priority: "major" },
  { text: "Sessions feel anxious and fragile", src: "user", priority: "major" },
  { text: "Charging is fragmented across networks", src: "competitor", priority: "major" },
  { text: "Pins are hard to read at a glance", src: "competitor", priority: "minor" },
  { text: "No durable record of past sessions", src: "competitor", priority: "minor" },
  { text: "Payment adds friction mid-session", src: "user", priority: "minor" },
  { text: "First-timers land with no orientation", src: "competitor", priority: "minor" },
];

const dot = (src: Finding["src"]) => (src === "user" ? "#57d9a3" : "var(--color-rouge)");

export default function ResearchPriority() {
  const [source, setSource] = useState<Source>("all");
  const dim = (f: Finding) => source !== "all" && f.src !== source;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      {/* source selector */}
      <div className="flex flex-wrap gap-2">
        {SOURCES.map((s) => (
          <button
            key={s.key}
            onClick={() => setSource(s.key)}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 font-sans text-[12px] uppercase tracking-[0.12em] transition-all ${
              source === s.key ? "border-rouge bg-rouge/10 text-white" : "border-white/12 text-ink/55 hover:border-rouge/40"
            }`}
          >
            {s.key !== "all" && <span className="h-2 w-2 rounded-full" style={{ background: dot(s.key as "competitor" | "user") }} />}
            {s.label}
          </button>
        ))}
      </div>

      <p className="mt-4 min-h-[40px] max-w-2xl text-[14px] leading-relaxed text-ink/60">
        {SOURCES.find((s) => s.key === source)?.note}
      </p>

      {/* priority lanes */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {(["major", "minor"] as const).map((lane) => (
          <div key={lane} className="rounded-2xl border border-white/8 bg-black/20 p-5">
            <div className="mb-4 flex items-center gap-2.5">
              <span className={`h-2.5 w-2.5 rounded-full ${lane === "major" ? "bg-rouge" : "bg-white/30"}`} />
              <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-ink/70">
                {lane === "major" ? "Solve first · major" : "Solve later · minor"}
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              {FINDINGS.filter((f) => f.priority === lane).map((f) => (
                <motion.div
                  key={f.text}
                  animate={{ opacity: dim(f) ? 0.25 : 1 }}
                  transition={{ duration: 0.3 }}
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
                    lane === "major" ? "border-rouge/25 bg-rouge/[0.04]" : "border-white/8 bg-white/[0.02]"
                  }`}
                >
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: dot(f.src) }} />
                  <span className="text-[14px] leading-snug text-ink/85">{f.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-5 text-center font-sans text-[11px] italic text-ink/40">
        Insight is only useful once it is ordered. Deciding what to solve now versus later is where research becomes a plan.
      </p>
    </div>
  );
}
