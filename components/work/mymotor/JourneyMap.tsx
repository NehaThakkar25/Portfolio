"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Stage = {
  key: string;
  title: string;
  blurb: string;
  steps: string[];
  fork?: { after: number; label: string };
};

const STAGES: Stage[] = [
  {
    key: "enter",
    title: "Enter",
    blurb: "From the MyMotor home or the in-app Garage, an EV owner steps into the charging module.",
    steps: ["Home / Garage", "Open charging", "First-time onboarding", "Live map"],
  },
  {
    key: "discover",
    title: "Discover",
    blurb: "Find a charger on the map and read its availability and speed at a glance.",
    steps: ["Land on map", "Search & filter", "Select a pin", "Read the detail", "Commit"],
    fork: { after: 2, label: "Occupied or faulty → back to the map" },
  },
  {
    key: "charge",
    title: "Charge",
    blurb: "Set up the session, start it, and ride out the live session, including its edge cases.",
    steps: ["Choose the gun", "Choose the vehicle", "Set the amount", "Start session", "Live session"],
    fork: { after: 3, label: "Gun won't lock / fault → guided recovery" },
  },
  {
    key: "settle",
    title: "Settle",
    blurb: "The closing arc where trust is confirmed or quietly eroded.",
    steps: ["Session ends", "Summary", "Invoice + email", "Leave feedback"],
  },
  {
    key: "manage",
    title: "Manage",
    blurb: "Returnable destinations that make the feature feel complete rather than minimal.",
    steps: ["EV Wallet", "Session history", "Our network", "Pin guide"],
  },
];

export default function JourneyMap() {
  const [sel, setSel] = useState<number | null>(null); // null = broad overview

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-ink/55">
          {sel === null ? "Broad pass · the whole module, zoomed out" : "Deep pass · inside the stage"}
        </span>
        {sel !== null && (
          <button
            onClick={() => setSel(null)}
            className="font-sans text-[11px] uppercase tracking-[0.16em] text-rouge-soft transition-colors hover:text-rouge"
          >
            ← Full journey
          </button>
        )}
      </div>

      {/* the rail of stages */}
      <div className="relative">
        <div className="absolute left-0 right-0 top-[19px] h-px bg-white/12" />
        <div
          className="absolute left-0 top-[19px] h-px bg-rouge transition-all duration-500"
          style={{ width: sel === null ? "100%" : `${((sel + 0.5) / STAGES.length) * 100}%` }}
        />
        <div className="relative grid grid-cols-5 gap-2">
          {STAGES.map((s, i) => {
            const active = sel === i;
            return (
              <button key={s.key} onClick={() => setSel(i)} className="group flex flex-col items-center text-center">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-full border font-serif text-[15px] transition-all duration-300 ${
                    active
                      ? "border-rouge bg-rouge text-white shadow-[0_0_22px_rgba(232,80,111,0.45)]"
                      : "border-white/20 bg-ground text-ink/70 group-hover:border-rouge/50"
                  }`}
                >
                  {i + 1}
                </span>
                <span className={`mt-3 font-serif text-[15px] transition-colors ${active ? "text-ink" : "text-ink/70"}`}>
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* panel */}
      <div className="mt-8">
        <AnimatePresence mode="wait">
          {sel === null ? (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid gap-3 sm:grid-cols-5"
            >
              {STAGES.map((s) => (
                <div key={s.key} className="rounded-2xl border border-white/8 bg-black/20 p-4">
                  <p className="text-[13px] leading-relaxed text-ink/65">{s.blurb}</p>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={STAGES[sel].key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="rounded-2xl border border-white/10 bg-black/25 p-6"
            >
              <p className="max-w-2xl text-[15px] leading-relaxed text-ink/70">{STAGES[sel].blurb}</p>

              {/* deep sub-flow */}
              <div className="mt-6 flex flex-wrap items-stretch gap-y-6">
                {STAGES[sel].steps.map((step, i) => (
                  <div key={step} className="flex items-center">
                    <div className="relative">
                      <div className="rounded-xl border border-rouge/25 bg-rouge/[0.05] px-4 py-3 text-[13px] font-medium text-ink/90">
                        {step}
                      </div>
                      {STAGES[sel].fork?.after === i && (
                        <div className="absolute left-1/2 top-full mt-3 w-max max-w-[200px] -translate-x-1/2">
                          <div className="mx-auto mb-2 h-3 w-px bg-rouge/40" />
                          <div className="rounded-lg border border-dashed border-rouge/40 bg-black/40 px-3 py-2 text-[11px] leading-snug text-rouge-soft">
                            {STAGES[sel].fork!.label}
                          </div>
                        </div>
                      )}
                    </div>
                    {i < STAGES[sel].steps.length - 1 && (
                      <span className="px-2 text-rouge-soft/60">
                        {STAGES[sel].key === "manage" ? "·" : "→"}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {STAGES[sel].key === "manage" && (
                <p className="mt-8 font-sans text-[11px] italic text-ink/40">
                  Not a linear flow, these live as their own destinations inside the module.
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {sel === null && (
        <p className="mt-6 text-center font-sans text-[11px] italic text-ink/40">
          Tap a stage to drop from the big picture into its flow, decision forks and all.
        </p>
      )}
    </div>
  );
}
