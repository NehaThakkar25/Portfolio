"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import AtuvaLogo from "@/components/work/atuva/AtuvaLogo";
import { HEROES } from "@/lib/atuva-brand";

const META = [
  { label: "Role", value: "Brand Identity & Packaging" },
  { label: "Deliverable", value: "Brand system + guidelines" },
  { label: "Category", value: "Branding & Identity" },
  { label: "Year", value: "2026" },
];

// deterministic floating crisps (no Math.random -> no hydration mismatch)
const FLOATERS = [
  { x: 10, y: 24, s: 30, c: 0, d: 6.5 },
  { x: 84, y: 18, s: 40, c: 2, d: 7.5 },
  { x: 22, y: 70, s: 24, c: 4, d: 6.0 },
  { x: 90, y: 66, s: 30, c: 5, d: 8.0 },
  { x: 68, y: 30, s: 20, c: 3, d: 5.5 },
  { x: 40, y: 82, s: 26, c: 1, d: 7.0 },
  { x: 6, y: 56, s: 22, c: 3, d: 6.8 },
  { x: 76, y: 84, s: 18, c: 0, d: 5.2 },
];

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden px-[6vw] pb-[10vh] pt-[24vh]">
      {/* floating crisps */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {FLOATERS.map((f, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{ left: `${f.x}%`, top: `${f.y}%`, width: f.s, height: f.s, background: HEROES[f.c].hex, opacity: 0.22 }}
            animate={reduce ? undefined : { y: [0, -14, 0], rotate: [0, 8, 0] }}
            transition={{ duration: f.d, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
          />
        ))}
      </div>

      <div className="relative text-center">
        <Link href="/work" className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/45 transition-colors hover:text-rouge">
          ← All work
        </Link>

        <div className="mt-8 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-rouge/40" />
          <span className="eyebrow">Case Study · Branding & Identity</span>
          <span className="h-px w-8 bg-rouge/40" />
        </div>

        <div className="mt-10 flex justify-center">
          <AtuvaLogo className="h-[88px] w-auto sm:h-[120px] lg:h-[150px]" />
        </div>

        <p className="mx-auto mt-12 max-w-xl font-serif text-[clamp(22px,3.2vw,34px)] font-normal italic leading-tight text-ink/85">
          &ldquo;We didn&rsquo;t just make it healthier.
          <br />
          We made it <span className="text-rouge-soft">crunchier</span>.&rdquo;
        </p>
        <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-ink/55">
          A full brand identity for Atuva, a freeze-dried fruit &amp; veg crisp brand: the strategy, the wordmark,
          a plum-and-fruit colour system, and a pack die-cut into the produce inside it. This is how it came together.
        </p>

        <dl className="mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
          {META.map((m) => (
            <div key={m.label}>
              <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-rouge-soft/70">{m.label}</dt>
              <dd className="mt-1.5 font-sans text-[13px] leading-snug text-ink/80">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-16 flex items-center justify-center gap-3 text-ink/35">
        <span className="h-10 w-px animate-[cue-pulse_2.4s_ease-in-out_infinite] bg-gradient-to-b from-rouge to-transparent" />
        <span className="font-sans text-[10px] uppercase tracking-[0.24em]">Scroll to read the story</span>
      </div>
    </section>
  );
}
