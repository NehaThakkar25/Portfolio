"use client";

import { useState } from "react";
import { bricolage, lato } from "@/lib/atuva-fonts";

const WEIGHTS = [
  { w: 400, label: "Regular" },
  { w: 600, label: "Semibold" },
  { w: 700, label: "Bold" },
  { w: 800, label: "Extrabold" },
];

export default function TypeTester() {
  const [text, setText] = useState("Strawberry");
  const [weight, setWeight] = useState(800);
  const shown = text.trim() || "Atuva";

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/55">Two families, three roles</span>
        <input
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 22))}
          placeholder="Type a flavour…"
          aria-label="Type to preview the fonts"
          className="w-full max-w-[240px] rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 font-sans text-[13px] text-ink placeholder:text-ink/35 focus:border-rouge focus:outline-none"
        />
      </div>

      {/* display · Bricolage */}
      <div className="mt-6 rounded-2xl border border-white/8 bg-black/20 p-6">
        <div className="flex items-baseline justify-between">
          <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-rouge-soft/70">Display · Bricolage Grotesque</span>
          <span className="font-sans text-[11px] text-ink/40">Logo, headlines, flavour names</span>
        </div>
        <div
          className={bricolage.className}
          style={{ fontWeight: weight, fontSize: "clamp(34px, 7vw, 68px)", textTransform: "uppercase", lineHeight: 1.02, marginTop: 12, letterSpacing: "0.01em", wordBreak: "break-word" }}
        >
          {shown}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {WEIGHTS.map((x) => (
            <button
              key={x.w}
              onClick={() => setWeight(x.w)}
              className={`rounded-full border px-3.5 py-1.5 font-sans text-[12px] transition-colors ${weight === x.w ? "border-rouge bg-rouge/10 text-white" : "border-white/12 text-ink/55 hover:border-rouge/40"}`}
            >
              {x.label} <span className="tabular-nums opacity-60">{x.w}</span>
            </button>
          ))}
        </div>
      </div>

      {/* body · Lato + data */}
      <div className="mt-4 grid gap-4 sm:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-white/8 bg-black/20 p-6">
          <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-rouge-soft/70">Body · Lato</span>
          <p className={lato.className} style={{ fontSize: 17, lineHeight: 1.6, marginTop: 12, color: "rgba(244,236,239,0.8)" }}>
            {shown}, freeze-dried until it crunches. One ingredient, nothing to read twice.
          </p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-black/20 p-6">
          <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-rouge-soft/70">Data · Lato tabular</span>
          <div className={lato.className} style={{ fontSize: 14, lineHeight: 1.7, marginTop: 12, color: "rgba(244,236,239,0.8)", fontVariantNumeric: "tabular-nums" }}>
            Net wt. 20 g<br />
            372 kcal · 4.1 g protein
          </div>
        </div>
      </div>
    </div>
  );
}
