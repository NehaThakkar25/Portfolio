"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Pin = { id: number; x: number; y: number; available: boolean; kw: number; fits: boolean; name: string };

const PINS: Pin[] = [
  { id: 0, x: 22, y: 28, available: true, kw: 22, fits: true, name: "High Street" },
  { id: 1, x: 52, y: 50, available: true, kw: 60, fits: true, name: "Riverside Hub" },
  { id: 2, x: 79, y: 24, available: false, kw: 50, fits: true, name: "Mall Deck P2" },
  { id: 3, x: 33, y: 74, available: true, kw: 7, fits: false, name: "Corner Lot" },
  { id: 4, x: 82, y: 72, available: false, kw: 120, fits: true, name: "Motorway Stop" },
];

const AVAIL = "#57d9a3";

export default function MapDiscovery() {
  const [sel, setSel] = useState(1);
  const p = PINS[sel];
  const worth = p.available && p.fits;

  return (
    <div className="grid gap-5 lg:grid-cols-[1.35fr_0.85fr]">
      {/* ── interactive map ── */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[rgba(10,4,7,0.6)] p-2">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
          {/* grid + roads */}
          <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="300" stroke="rgba(255,255,255,0.045)" />
            ))}
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 50} x2="400" y2={i * 50} stroke="rgba(255,255,255,0.045)" />
            ))}
            <path d="M-10 150 Q 150 120 220 160 T 420 120" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="11" strokeLinecap="round" />
            <path d="M120 -10 Q 160 140 210 150 T 300 320" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" strokeLinecap="round" />
          </svg>

          {/* pins */}
          {PINS.map((pin) => {
            const active = pin.id === sel;
            const dotColor = pin.available ? AVAIL : "var(--color-rouge)";
            return (
              <button
                key={pin.id}
                onClick={() => setSel(pin.id)}
                aria-label={`${pin.name}, ${pin.available ? "available" : "in use"}, ${pin.kw} kilowatts`}
                className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 hover:scale-110"
                style={{ left: `${pin.x}%`, top: `${pin.y}%`, zIndex: active ? 20 : 10 }}
              >
                {active && (
                  <motion.span
                    layoutId="pinring"
                    className="absolute left-1/2 top-1/2 h-[54px] w-[54px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-rouge"
                    style={{ boxShadow: "0 0 22px rgba(232,80,111,0.4)" }}
                  />
                )}
                <span
                  className={`relative flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-sans text-[11px] font-semibold tabular-nums backdrop-blur-sm ${
                    active ? "border-rouge bg-[rgba(64,22,38,0.95)] text-white" : "border-white/20 bg-[rgba(18,7,11,0.9)] text-ink/85"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: dotColor }} />
                  {pin.kw}kW
                </span>
              </button>
            );
          })}
        </div>

        {/* selected detail bar */}
        <AnimatePresence mode="wait">
          <motion.div
            key={sel}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/30 px-5 py-4"
          >
            <div>
              <div className="font-serif text-[19px] text-ink">{p.name}</div>
              <div className="font-sans text-[11px] uppercase tracking-[0.14em] text-ink/45">{p.kw}kW charger</div>
            </div>
            <div className="flex gap-2">
              <Answer ok={p.available} label={p.available ? "Free now" : "In use"} />
              <Answer ok={p.fits} label={p.fits ? "Fits your car" : "Too slow"} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── two questions + pin anatomy ── */}
      <div className="flex flex-col gap-5">
        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
          <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-ink/55">The mind's first filter</span>
          <p className="mt-3 text-[14px] leading-relaxed text-ink/60">
            Low on charge and slightly on edge, a driver's brain runs one fast filter before anything else:
          </p>
          <div className="mt-4 flex flex-col gap-3">
            <Verdict n="1" q="Is a charger near me free right now?" ok={p.available} />
            <Verdict n="2" q="Does it charge at a speed my car accepts?" ok={p.fits} />
          </div>
          <div
            className={`mt-5 rounded-xl border px-4 py-3 text-center font-sans text-[12px] uppercase tracking-[0.14em] transition-colors ${
              worth ? "border-rouge/40 bg-rouge/[0.07] text-rouge-soft" : "border-white/12 bg-white/[0.02] text-ink/50"
            }`}
          >
            {worth ? "Worth stopping for" : "Keep looking"}
          </div>
        </div>

        {/* anatomy */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
          <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-ink/55">Read a pin</span>
          <div className="mt-4 flex items-center gap-5">
            <span className="relative flex shrink-0 items-center gap-1.5 rounded-full border-2 border-rouge bg-[rgba(64,22,38,0.95)] px-3 py-2 font-sans text-[13px] font-semibold text-white shadow-[0_0_22px_rgba(232,80,111,0.4)]">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: AVAIL }} />
              60kW
            </span>
            <ul className="space-y-2 text-[12.5px] leading-snug text-ink/65">
              <li><span className="text-ink">Dot</span> · green is free, rouge is in use</li>
              <li><span className="text-ink">Number</span> · speed your car can accept</li>
              <li><span className="text-ink">Ring</span> · the one you&rsquo;re routing to</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function Answer({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span
      className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-sans text-[11px] uppercase tracking-[0.1em] ${
        ok ? "border-[#57d9a3]/40 text-[#8fe8c4]" : "border-rouge/40 text-rouge-soft"
      }`}
    >
      <span className="text-[12px]">{ok ? "✓" : "✕"}</span>
      {label}
    </span>
  );
}

function Verdict({ n, q, ok }: { n: string; q: string; ok: boolean }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-black/20 px-4 py-3">
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-rouge/40 font-serif text-[13px] italic text-rouge-soft">
        {n}
      </span>
      <span className="flex-1 text-[13px] leading-snug text-ink/80">{q}</span>
      <span
        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] text-white ${ok ? "bg-[#3fbf88]" : "bg-rouge"}`}
      >
        {ok ? "✓" : "✕"}
      </span>
    </div>
  );
}
