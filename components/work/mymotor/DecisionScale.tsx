"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const THREADS = [
  {
    key: "segmentation",
    title: "Strategic segmentation",
    body: "EV owners are a distinct, growing, underserved segment, and charging is their most frequent, most emotionally charged interaction with the vehicle.",
  },
  {
    key: "retention",
    title: "Retention engine",
    body: "Charging is weekly, sometimes daily, not a once-a-year renewal. A reason to open the app out of habit, not obligation.",
  },
  {
    key: "gap",
    title: "An unsolved gap",
    body: "The market was full of charging apps and frustrated users. Room to do it better inside a product they already trusted.",
  },
];

export default function DecisionScale() {
  const [on, setOn] = useState<Record<string, boolean>>({});
  const count = THREADS.filter((t) => on[t.key]).length;

  // 0 threads -> skeptic side heavy (left down); 3 threads -> proceed side down.
  const angle = -10 + count * (20 / 3);
  const decided = count === 3;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-9">
      {/* the balance */}
      <div className="relative mx-auto h-[210px] w-full max-w-[440px]">
        {/* beam + pans, pivoting on the fulcrum */}
        <div className="absolute left-1/2 top-[52px] w-full -translate-x-1/2">
          <motion.div
            className="relative mx-auto h-1.5 w-[86%] rounded-full bg-gradient-to-r from-rouge-soft/70 via-rouge to-rouge-soft/70"
            style={{ transformOrigin: "center" }}
            animate={{ rotate: angle }}
            transition={{ type: "spring", stiffness: 90, damping: 12 }}
          >
            <span className="absolute -left-1 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-rouge-soft" />
            <span className="absolute -right-1 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-rouge-soft" />
          </motion.div>

          {/* left pan: skepticism (fixed weight) */}
          <motion.div
            className="absolute left-[4%] top-0"
            animate={{ y: -angle * 1.5 }}
            transition={{ type: "spring", stiffness: 90, damping: 12 }}
          >
            <Rod />
            <Pan active={!decided} label="Doubt" sub="pure-play rivals" tone="doubt" />
          </motion.div>

          {/* right pan: the case for (grows with threads) */}
          <motion.div
            className="absolute right-[4%] top-0"
            animate={{ y: angle * 1.5 }}
            transition={{ type: "spring", stiffness: 90, damping: 12 }}
          >
            <Rod />
            <Pan active={count > 0} label={`${count}/3`} sub="reasons to build" tone="build" glow={count} />
          </motion.div>
        </div>

        {/* fulcrum */}
        <div className="absolute left-1/2 top-[58px] -translate-x-1/2">
          <div className="h-[92px] w-1 rounded-full bg-white/15" />
          <div
            className="mx-auto -mt-1 h-0 w-0 border-x-[26px] border-t-[30px] border-x-transparent"
            style={{ borderTopColor: "rgba(255,255,255,0.10)" }}
          />
        </div>
      </div>

      {/* verdict */}
      <div className="mt-2 flex justify-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={decided ? "yes" : "weigh"}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className={`rounded-full border px-5 py-2 font-sans text-[11px] uppercase tracking-[0.18em] ${
              decided
                ? "border-rouge bg-rouge/10 text-white shadow-[0_0_28px_rgba(232,80,111,0.3)]"
                : "border-white/12 text-ink/50"
            }`}
          >
            {decided ? "Verdict: Proceed" : "Weigh the case for it →"}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* the three threads to place on the scale */}
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {THREADS.map((t) => {
          const active = !!on[t.key];
          return (
            <button
              key={t.key}
              onClick={() => setOn((p) => ({ ...p, [t.key]: !p[t.key] }))}
              className={`group rounded-2xl border p-5 text-left transition-all duration-300 ${
                active
                  ? "border-rouge/50 bg-rouge/[0.06]"
                  : "border-white/10 bg-white/[0.02] hover:border-rouge/30"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-[17px] text-ink">{t.title}</span>
                <span
                  className={`grid h-5 w-5 place-items-center rounded-full border text-[11px] transition-colors ${
                    active ? "border-rouge bg-rouge text-white" : "border-white/25 text-ink/40"
                  }`}
                >
                  {active ? "✓" : "+"}
                </span>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-ink/60">{t.body}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Rod() {
  return <div className="mx-auto h-9 w-px bg-white/20" />;
}

function Pan({
  active,
  label,
  sub,
  tone,
  glow = 0,
}: {
  active: boolean;
  label: string;
  sub: string;
  tone: "doubt" | "build";
  glow?: number;
}) {
  return (
    <div
      className={`grid h-[68px] w-[112px] place-items-center rounded-2xl border text-center transition-all duration-500 ${
        active
          ? tone === "build"
            ? "border-rouge/50 bg-rouge/[0.08]"
            : "border-white/25 bg-white/[0.05]"
          : "border-white/10 bg-white/[0.02] opacity-60"
      }`}
      style={glow ? { boxShadow: `0 0 ${8 + glow * 8}px rgba(232,80,111,${0.12 + glow * 0.08})` } : undefined}
    >
      <div>
        <div className={`font-serif text-[20px] ${tone === "build" ? "text-rouge-soft" : "text-ink/80"}`}>{label}</div>
        <div className="mt-0.5 font-sans text-[9px] uppercase tracking-[0.14em] text-ink/45">{sub}</div>
      </div>
    </div>
  );
}
