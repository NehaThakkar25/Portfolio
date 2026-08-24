"use client";

import { useState } from "react";

const PALETTE = [
  { name: "Himalayan Cream", hex: "#F2EAD9", use: "Canvas and breathing room" },
  { name: "Warm Sand", hex: "#D8C6A4", use: "Sections and quiet cards" },
  { name: "Pine Sage", hex: "#8B9A7A", use: "Nature, calm accents" },
  { name: "Terracotta Clay", hex: "#B06B45", use: "Warmth and gentle calls to action" },
  { name: "River Stone", hex: "#A99B84", use: "Muted supporting tone" },
  { name: "Bark", hex: "#33291F", use: "Text and grounding" },
];

// crude luminance check to pick readable text over a swatch
const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62;
};

export default function PaletteShowcase() {
  const [sel, setSel] = useState(0);
  const c = PALETTE[sel];
  const ink = isLight(c.hex) ? "#33291f" : "#f2ead9";

  return (
    <div className="overflow-hidden rounded-3xl p-6 sm:p-8" style={{ background: "#f2ead9" }}>
      <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#8a7a5f]">The palette</span>
      <div className="mt-5 grid gap-6 sm:grid-cols-[1.1fr_1fr]">
        {/* feature swatch */}
        <div
          className="flex min-h-[190px] flex-col justify-between rounded-2xl p-6 transition-colors duration-500"
          style={{ background: c.hex, color: ink }}
        >
          <span className="font-sans text-[11px] uppercase tracking-[0.16em] opacity-70">{c.use}</span>
          <div>
            <div className="font-serif text-[26px] leading-tight">{c.name}</div>
            <div className="mt-1 font-sans text-[13px] uppercase tracking-[0.14em] opacity-70">{c.hex}</div>
          </div>
        </div>

        {/* swatch chips */}
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-2">
          {PALETTE.map((p, i) => (
            <button
              key={p.hex}
              onMouseEnter={() => setSel(i)}
              onFocus={() => setSel(i)}
              onClick={() => setSel(i)}
              className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition-all ${
                sel === i ? "border-[#33291f]/40 bg-white/40" : "border-transparent hover:bg-white/30"
              }`}
            >
              <span className="h-9 w-9 shrink-0 rounded-lg border border-black/10" style={{ background: p.hex }} />
              <span className="min-w-0">
                <span className="block truncate font-sans text-[12px] text-[#33291f]">{p.name}</span>
                <span className="block font-sans text-[10px] uppercase tracking-[0.12em] text-[#8a7a5f]">{p.hex}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <p className="mt-5 font-sans text-[12px] italic text-[#8a7a5f]">
        Tones pulled from the villa itself: cream walls, pine slopes, terracotta clay, river stone.
      </p>
    </div>
  );
}
