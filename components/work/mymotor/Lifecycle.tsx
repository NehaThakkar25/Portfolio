"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Step = { title: string; phase: string; happy: string[]; edges: string[] };

const STEPS: Step[] = [
  {
    title: "Discovery",
    phase: "Find & commit",
    happy: ["Find a charger on the map", "Read availability and speed at a glance", "Search and filter to narrow the field", "Open a pin's detail", "Commit to a charger"],
    edges: ["Pin turns out occupied or faulty → straight back to the map"],
  },
  {
    title: "Set up the session",
    phase: "Three small, unambiguous choices",
    happy: ["Which gun is physically plugged in", "Which vehicle is being charged", "How much: by units or by amount"],
    edges: ["A mistake here charges the wrong car, the wrong way, for the wrong amount, so each choice was made impossible to misread"],
  },
  {
    title: "Active session",
    phase: "The anxious middle",
    happy: ["Start the charge", "Live, real-time session progress"],
    edges: ["Gun won't lock", "Session won't start", "Connection drops mid-charge", "Charger reports a fault", "Each mapped and handled with grace, not just the happy path"],
  },
  {
    title: "After the session",
    phase: "Close the loop",
    happy: ["Session summary", "Invoice", "Emailed receipt", "Collect feedback on the session"],
    edges: ["This is where trust is confirmed or quietly eroded, so it was treated as first-class, not an afterthought"],
  },
];

export default function Lifecycle() {
  const [sel, setSel] = useState(0);
  const s = STEPS[sel];

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      {/* stepper */}
      <div className="relative">
        <div className="absolute left-[8%] right-[8%] top-5 h-px bg-white/12" />
        <div
          className="absolute left-[8%] top-5 h-px bg-rouge transition-all duration-500"
          style={{ width: `${(sel / (STEPS.length - 1)) * 84}%` }}
        />
        <div className="relative grid grid-cols-4 gap-2">
          {STEPS.map((step, i) => {
            const active = i === sel;
            const done = i < sel;
            return (
              <button key={step.title} onClick={() => setSel(i)} className="group flex flex-col items-center text-center">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-full border font-serif text-[14px] transition-all duration-300 ${
                    active
                      ? "border-rouge bg-rouge text-white shadow-[0_0_22px_rgba(232,80,111,0.45)]"
                      : done
                        ? "border-rouge/50 bg-rouge/15 text-rouge-soft"
                        : "border-white/20 bg-ground text-ink/60 group-hover:border-rouge/50"
                  }`}
                >
                  {i + 1}
                </span>
                <span className={`mt-3 hidden font-serif text-[14px] leading-tight sm:block ${active ? "text-ink" : "text-ink/65"}`}>
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={sel}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="mt-9"
        >
          <div className="mb-6 sm:hidden">
            <h3 className="font-serif text-[22px] text-ink">{s.title}</h3>
          </div>
          <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-rouge-soft/70">{s.phase}</span>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {/* happy path */}
            <div className="rounded-2xl border border-white/8 bg-black/20 p-5">
              <div className="mb-4 flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.16em] text-ink/60">
                <span className="h-2 w-2 rounded-full bg-[#57d9a3]" /> The normal path
              </div>
              <ol className="space-y-2.5">
                {s.happy.map((h, i) => (
                  <li key={h} className="flex gap-3 text-[14px] leading-snug text-ink/80">
                    <span className="font-sans text-[12px] tabular-nums text-ink/35">{String(i + 1).padStart(2, "0")}</span>
                    {h}
                  </li>
                ))}
              </ol>
            </div>

            {/* edge cases */}
            <div className="rounded-2xl border border-rouge/25 bg-rouge/[0.04] p-5">
              <div className="mb-4 flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.16em] text-rouge-soft">
                <span className="h-2 w-2 rounded-full bg-rouge" /> When reality doesn&rsquo;t cooperate
              </div>
              <ul className="space-y-2.5">
                {s.edges.map((e) => (
                  <li key={e} className="flex gap-2.5 text-[14px] leading-snug text-ink/75">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-rouge" />
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <p className="mt-7 text-center font-sans text-[11px] italic text-ink/40">
        The normal case is easy to design. The value lived in the sessions that stalled, faulted, or dropped.
      </p>
    </div>
  );
}
