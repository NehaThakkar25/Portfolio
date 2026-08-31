"use client";

import { useState } from "react";
import { PLUM, HEROES, NEUTRALS } from "@/lib/atuva-brand";
import AtuvaLogo from "@/components/work/atuva/AtuvaLogo";

const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6;
};

const plumRole = (step: number) =>
  step === 600 ? "The brand colour" : step >= 700 ? "Type & dark grounds" : step <= 200 ? "Tints & fills" : "States & charts";

const SANDS = [
  { name: "Shell", hex: NEUTRALS.shell },
  { name: "Sand 100", hex: NEUTRALS.sand100 },
  { name: "Sand 200", hex: NEUTRALS.sand200 },
  { name: "Sand 300", hex: NEUTRALS.sand300 },
  { name: "Sand 400", hex: NEUTRALS.sand400 },
  { name: "Sand 500", hex: NEUTRALS.sand500 },
];

export default function ColorSystem() {
  const [plum, setPlum] = useState(6); // index of 600
  const [hero, setHero] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (hex: string) => {
    navigator.clipboard?.writeText(hex).then(() => {
      setCopied(hex);
      setTimeout(() => setCopied((c) => (c === hex ? null : c)), 1100);
    });
  };

  const p = PLUM[plum];
  const h = HEROES[hero];

  return (
    <div className="space-y-8">
      {/* Primary: Atuva Plum */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/55">Primary · Atuva Plum</span>
        <div className="mt-5 grid gap-6 sm:grid-cols-[0.8fr_1.2fr]">
          {/* feature */}
          <button
            onClick={() => copy(p.hex)}
            className="flex min-h-[150px] flex-col justify-between rounded-2xl p-5 text-left transition-colors duration-300"
            style={{ background: p.hex, color: isLight(p.hex) ? "#280E24" : "#fff" }}
          >
            <span className="font-sans text-[11px] uppercase tracking-[0.16em] opacity-75">{plumRole(p.step)}</span>
            <div>
              <div className="font-serif text-[26px]">Plum {p.step}</div>
              <div className="mt-1 font-sans text-[13px] uppercase tracking-[0.14em] opacity-80">
                {copied === p.hex ? "Copied ✓" : p.hex}
              </div>
            </div>
          </button>
          {/* ramp */}
          <div>
            <div className="flex h-[150px] gap-1.5">
              {PLUM.map((s, i) => (
                <button
                  key={s.step}
                  onMouseEnter={() => setPlum(i)}
                  onFocus={() => setPlum(i)}
                  onClick={() => copy(s.hex)}
                  aria-label={`Plum ${s.step}, ${s.hex}`}
                  className="flex-1 rounded-lg transition-transform duration-200 hover:scale-y-105"
                  style={{ background: s.hex, outline: plum === i ? "2px solid rgba(255,255,255,0.7)" : "none", outlineOffset: 2 }}
                />
              ))}
            </div>
            <p className="mt-3 font-sans text-[11px] italic text-ink/40">
              600 is the brand block on every pack, constancy is what makes four loud packs read as one brand.
            </p>
          </div>
        </div>
      </div>

      {/* Secondary: fruit Heroes */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/55">Secondary · Fruit Heroes</span>
          <span className="font-sans text-[11px] italic text-ink/40">One Hero per pack, never two.</span>
        </div>
        <div className="mt-5 grid gap-6 sm:grid-cols-[1.2fr_0.8fr]">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {HEROES.map((f, i) => (
              <button
                key={f.name}
                onMouseEnter={() => setHero(i)}
                onFocus={() => setHero(i)}
                onClick={() => copy(f.hex)}
                className="flex flex-col justify-between rounded-2xl p-4 text-left transition-transform duration-200 hover:-translate-y-0.5"
                style={{ background: f.hex, color: isLight(f.hex) ? "#280E24" : "#fff", minHeight: 84, outline: hero === i ? "2px solid rgba(255,255,255,0.7)" : "none", outlineOffset: 2 }}
              >
                <span className="font-serif text-[17px]">{f.name}</span>
                <span className="font-sans text-[11px] uppercase tracking-[0.12em] opacity-80">{copied === f.hex ? "Copied ✓" : f.hex}</span>
              </button>
            ))}
          </div>
          {/* mini pack recolored by hero */}
          <div className="flex items-center justify-center">
            <div
              className="flex aspect-[3/4] w-[120px] flex-col items-center justify-center rounded-2xl transition-colors duration-300"
              style={{ background: h.hex, color: isLight(h.hex) ? "#280E24" : "#fff", borderRadius: "18px 18px 10px 10px" }}
            >
              <AtuvaLogo className="h-6 w-auto" />
              <span className="mt-1.5 font-sans text-[9px] uppercase tracking-[0.16em] opacity-80">{h.name}</span>
              <div className="mt-3 h-12 w-[70%] rounded-lg" style={{ background: "#FAF5F0" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Neutrals: rosy sands */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/55">Neutrals · Rosy sands</span>
          <span className="font-sans text-[11px] italic text-ink/40">Rosy, not beige, they sit on the plum side of the arc.</span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {SANDS.map((s) => (
            <button key={s.name} onClick={() => copy(s.hex)} className="rounded-xl p-3 text-left" style={{ background: s.hex, color: "#3a2f28" }}>
              <div className="h-8" />
              <div className="font-sans text-[12px]">{s.name}</div>
              <div className="font-sans text-[10px] uppercase tracking-[0.1em] opacity-70">{copied === s.hex ? "Copied ✓" : s.hex}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
