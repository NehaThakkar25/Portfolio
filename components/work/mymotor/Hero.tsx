"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const META = [
  { label: "Role", value: "Experience & Product Design" },
  { label: "Type", value: "B2C · Feature inside a super-app" },
  { label: "Year", value: "2025" },
  { label: "Status", value: "Shipped & monitored" },
];

// Deterministic pins (no Math.random -> no hydration mismatch).
const PINS = [
  { x: 96, y: 88, kw: "22", available: true, big: false },
  { x: 188, y: 150, kw: "60", available: true, big: true }, // the selected/destination pin
  { x: 286, y: 104, kw: "50", available: false, big: false },
  { x: 132, y: 214, kw: "7", available: true, big: false },
  { x: 300, y: 220, kw: "120", available: false, big: false },
];

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden px-[6vw] pb-[10vh] pt-[24vh]">
      <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ── narrative side ── */}
        <div>
          <Link
            href="/work"
            className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/45 transition-colors hover:text-rouge"
          >
            ← All work
          </Link>

          <div className="mt-7 flex items-center gap-3">
            <span className="eyebrow">Case Study</span>
            <span className="h-px w-10 bg-rouge/40" />
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/45">Case Studies</span>
          </div>

          <h1 className="mt-6 font-serif text-[clamp(36px,5.6vw,72px)] font-normal leading-[0.98]">
            Designing EV Charging
            <br />
            inside <span className="italic text-rouge-soft">MyMotor</span>
          </h1>

          <p className="mt-7 max-w-xl text-[clamp(17px,2vw,22px)] font-light leading-relaxed text-ink/75">
            Most case studies start at the wireframe. This one starts at a harder question:{" "}
            <span className="text-ink">should the feature exist at all?</span>
          </p>

          <dl className="mt-11 grid max-w-xl grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
            {META.map((m) => (
              <div key={m.label}>
                <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-rouge-soft/70">{m.label}</dt>
                <dd className="mt-1.5 font-sans text-[13px] leading-snug text-ink/80">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ── map visual side ── */}
        <div className="hero-card relative rounded-3xl p-5 sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-ink/45">Charger discovery</span>
            <span className="flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.16em] text-ink/55">
              <span className="h-1.5 w-1.5 rounded-full bg-[#57d9a3]" /> Available
              <span className="ml-2 h-1.5 w-1.5 rounded-full bg-rouge" /> In use
            </span>
          </div>

          <svg viewBox="0 0 400 320" className="w-full" role="img" aria-label="Illustrative charger map with pins">
            <defs>
              <radialGradient id="mapGlow" cx="47%" cy="47%" r="60%">
                <stop offset="0%" stopColor="rgba(232,80,111,0.16)" />
                <stop offset="100%" stopColor="rgba(232,80,111,0)" />
              </radialGradient>
            </defs>
            <rect x="0" y="0" width="400" height="320" rx="16" fill="rgba(10,4,7,0.5)" />
            <rect x="0" y="0" width="400" height="320" rx="16" fill="url(#mapGlow)" />

            {/* grid */}
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="320" stroke="rgba(255,255,255,0.05)" />
            ))}
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 50} x2="400" y2={i * 50} stroke="rgba(255,255,255,0.05)" />
            ))}

            {/* roads */}
            <path d="M-10 210 Q 150 180 210 150 T 420 70" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="10" strokeLinecap="round" />
            <path d="M60 -10 Q 90 130 188 150 T 360 330" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8" strokeLinecap="round" />

            {/* animated route: you -> destination pin */}
            <motion.path
              d="M70 260 Q 130 210 188 150"
              fill="none"
              stroke="var(--color-rouge)"
              strokeWidth="2.5"
              strokeDasharray="2 7"
              strokeLinecap="round"
              initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            />

            {/* "you are here" */}
            <circle cx="70" cy="260" r="6" fill="var(--color-rouge)" />
            <circle cx="70" cy="260" r="6" fill="none" stroke="var(--color-rouge)" strokeWidth="1.5">
              {!reduce && <animate attributeName="r" values="6;16;6" dur="2.6s" repeatCount="indefinite" />}
              {!reduce && <animate attributeName="opacity" values="0.7;0;0.7" dur="2.6s" repeatCount="indefinite" />}
            </circle>

            {/* pins */}
            {PINS.map((p, i) => {
              const dot = p.available ? "#57d9a3" : "var(--color-rouge)";
              const r = p.big ? 15 : 10;
              return (
                <g key={i}>
                  {p.big && (
                    <circle cx={p.x} cy={p.y} r="26" fill="none" stroke="rgba(232,80,111,0.4)" strokeWidth="1">
                      {!reduce && <animate attributeName="r" values="20;30;20" dur="3s" repeatCount="indefinite" />}
                      {!reduce && <animate attributeName="opacity" values="0.6;0.1;0.6" dur="3s" repeatCount="indefinite" />}
                    </circle>
                  )}
                  <circle cx={p.x} cy={p.y} r={r} fill="rgba(18,7,11,0.92)" stroke={p.big ? "var(--color-rouge)" : "rgba(255,255,255,0.25)"} strokeWidth={p.big ? 2 : 1} />
                  <circle cx={p.x} cy={p.y - (p.big ? 3 : 2)} r={p.big ? 4 : 3} fill={dot} />
                  <text x={p.x} y={p.y + (p.big ? 8 : 6)} textAnchor="middle" fontSize={p.big ? 8 : 6} fill="rgba(244,236,239,0.8)" fontFamily="var(--font-sans)">
                    {p.kw}kW
                  </text>
                </g>
              );
            })}

            {/* callout on the destination pin */}
            <g transform="translate(210, 118)">
              <rect x="0" y="0" width="118" height="34" rx="8" fill="rgba(64,22,38,0.92)" stroke="rgba(232,80,111,0.5)" />
              <circle cx="14" cy="17" r="4" fill="#57d9a3" />
              <text x="26" y="15" fontSize="8" fill="var(--color-ink)" fontFamily="var(--font-sans)">Available now</text>
              <text x="26" y="26" fontSize="7.5" fill="rgba(244,236,239,0.6)" fontFamily="var(--font-sans)">60kW · fits your car</text>
            </g>
          </svg>

          <p className="mt-4 text-center font-sans text-[11px] italic text-ink/40">
            Two questions, answered at a glance: is it free, and is it fast enough?
          </p>
        </div>
      </div>

      {/* scroll cue */}
      <div className="mt-16 flex items-center gap-3 text-ink/35">
        <span className="h-10 w-px animate-[cue-pulse_2.4s_ease-in-out_infinite] bg-gradient-to-b from-rouge to-transparent" />
        <span className="font-sans text-[10px] uppercase tracking-[0.24em]">Scroll to read the story</span>
      </div>
    </section>
  );
}
