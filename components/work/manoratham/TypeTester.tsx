"use client";

import { useState } from "react";
import { satoshi, samarkan } from "@/lib/manoratham-fonts";

const PRESETS = ["Manoratham", "Rooms", "Amenities", "A soulful escape"];

export default function TypeTester() {
  const [text, setText] = useState("Manoratham");
  const shown = text.trim() || "Manoratham";

  return (
    <div className="space-y-4">
      {/* input */}
      <div className="rounded-2xl border border-rouge/25 bg-rouge/[0.04] px-5 py-5">
        <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-rouge-soft/80">Try it, type anything below</span>
        <input
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 24))}
          placeholder="Type a word…"
          aria-label="Type to preview the fonts"
          className="mt-3 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 font-sans text-[18px] text-ink placeholder:text-ink/35 focus:border-rouge focus:outline-none"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p}
              onClick={() => setText(p)}
              className={`rounded-full border px-3 py-1.5 font-sans text-[12px] transition-colors ${shown === p ? "border-rouge bg-rouge/10 text-white" : "border-white/12 text-ink/55 hover:border-rouge/40 hover:text-ink"}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Samarkan wordmark */}
      <div className="rounded-3xl p-7" style={{ background: "#f2ead9", color: "#33291f" }}>
        <div className="flex items-baseline justify-between">
          <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#8a7a5f]">Logo · Samarkan</span>
          <span className="font-sans text-[11px] text-[#8a7a5f]">Wordmark</span>
        </div>
        <div className={`${samarkan.className} mt-3 text-[clamp(38px,8vw,68px)] lowercase leading-none`} style={{ wordBreak: "break-word" }}>
          {shown}
        </div>
      </div>

      {/* Playfair display + Satoshi body */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl p-7" style={{ background: "#f2ead9", color: "#33291f" }}>
          <div className="flex items-baseline justify-between">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#8a7a5f]">Display · Playfair Display</span>
            <span className="font-sans text-[11px] text-[#8a7a5f]">Feeling</span>
          </div>
          <div className="mt-4 font-serif text-[clamp(26px,4.4vw,42px)] italic leading-tight" style={{ wordBreak: "break-word" }}>
            {shown}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-7">
          <div className="flex items-baseline justify-between">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-rouge-soft/70">Body · Satoshi</span>
            <span className="font-sans text-[11px] text-ink/40">Clarity</span>
          </div>
          <p className={satoshi.className} style={{ fontSize: 16, lineHeight: 1.6, marginTop: 16, color: "rgba(244,236,239,0.78)" }}>
            {shown}, a soulful Himalayan escape where nature, comfort, and design quietly coexist.
          </p>
        </div>
      </div>
    </div>
  );
}
