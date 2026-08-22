"use client";

import Link from "next/link";
import ChargingMapVisual from "@/components/work/mymotor/ChargingMapVisual";

const META = [
  { label: "Role", value: "Experience & Product Design" },
  { label: "Type", value: "B2C · Feature inside a super-app" },
  { label: "Year", value: "2025" },
  { label: "Status", value: "Shipped & monitored" },
];

export default function Hero() {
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

          <ChargingMapVisual className="w-full" />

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
