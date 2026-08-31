"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { MISUSES } from "@/lib/atuva-brand";
import { ATUVA_LOGO_SRC } from "@/components/work/atuva/AtuvaLogo";

const ANATOMY = [
  { k: "Lowercase", v: "Reads friendlier; the round bowls give the mark something to sculpt." },
  { k: "The leaves", v: "A universal visual cue for fruit, sprouting where a fruit's leaves would." },
  { k: "Terminal softness", v: "Stroke ends share the pack's minimum die radius, one corner logic." },
];

// MISUSES order: 0 stretch, 1 rotate, 2 re-colour, 3 add effects, 4 split,
// 5 re-typeset, 6 busy background, 7 crowd it.
// Real, altered-mark images (centered, transparent). Fill these three in when
// the links arrive; the rest are derived from the real logo.
const MISUSE_IMG: Record<number, string> = {
  2: "https://i.postimg.cc/C14ntKsd/autva-recolor.png",
  4: "https://i.postimg.cc/wjsyz2Qn/split-the-lockup.png",
  5: "https://i.postimg.cc/Vkjf4VFD/retye-set.png",
};
const IMG_STATES = [2, 4, 5];

// CSS treatment applied to the real logo for the marks we can derive.
function markStyle(mis: number | null): React.CSSProperties {
  switch (mis) {
    case 0: return { transform: "scaleX(1.55)" };
    case 1: return { transform: "rotate(-8deg)" };
    case 3: return { filter: "drop-shadow(3px 3px 0 rgba(0,0,0,0.3)) drop-shadow(0 0 16px rgba(232,80,111,0.95))" };
    default: return {};
  }
}

export default function LogoLab() {
  const [mis, setMis] = useState<number | null>(null);
  const busy = mis === 6;
  const crowd = mis === 7;
  const usesImg = mis !== null && IMG_STATES.includes(mis);
  const userImg = mis !== null ? MISUSE_IMG[mis] : undefined;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/55">Eight ways to break the mark</span>
        <span
          className="rounded-full px-3 py-1 font-sans text-[11px] uppercase tracking-[0.14em]"
          style={{ background: mis === null ? "rgba(140,193,82,0.15)" : "rgba(247,84,84,0.15)", color: mis === null ? "#a7d06a" : "#f78" }}
        >
          {mis === null ? "Correct ✓" : "Don't ✕"}
        </span>
      </div>

      {/* stage (the logo lives on Shell) */}
      <div
        className="relative mt-5 flex min-h-[220px] items-center justify-center overflow-hidden rounded-2xl p-6 transition-all duration-300"
        style={{
          background: busy
            ? "conic-gradient(from 30deg, #F75454, #F59300, #FFEA7E, #9CAB26, #F4529F, #8E1F47, #F75454)"
            : "#FAF5F0",
        }}
      >
        {crowd && (
          <>
            <span className="absolute left-6 top-6 h-8 w-8 rounded-full bg-[#F75454]" />
            <span className="absolute bottom-6 right-8 h-10 w-10 rounded-full bg-[#9CAB26]" />
            <span className="absolute right-10 top-8 h-6 w-6 rounded-full bg-[#F4529F]" />
            <span className="pointer-events-none absolute inset-[24%] rounded-xl border-2 border-dashed border-[#F75454]/70" />
          </>
        )}

        {usesImg ? (
          userImg ? (
            <img src={userImg} alt={`${MISUSES[mis as number].title} (incorrect)`} className="relative z-10 h-[92px] w-auto object-contain" />
          ) : (
            <div className="relative z-10 flex flex-col items-center gap-2 text-[#8a7a5f]">
              <span className="rounded-xl border-2 border-dashed border-[#c9b6b0] px-6 py-5 font-serif text-[15px] italic">
                &ldquo;{MISUSES[mis as number].title}&rdquo; example
              </span>
              <span className="font-sans text-[11px]">image to be added</span>
            </div>
          )
        ) : (
          <img src={ATUVA_LOGO_SRC} alt="atuva logo" className="relative z-10 h-[80px] w-auto" style={markStyle(mis)} />
        )}
      </div>

      {/* caption */}
      <p className="mt-4 min-h-[20px] text-center font-sans text-[13px] text-ink/60">
        {mis === null ? "Plum 600 wordmark, level, on a Shell ground." : `${MISUSES[mis].title} · ${MISUSES[mis].note}`}
      </p>

      {/* controls */}
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <button
          onClick={() => setMis(null)}
          className={`rounded-full border px-4 py-2 font-sans text-[12px] transition-colors ${mis === null ? "border-[#8CC152] bg-[#8CC152]/10 text-white" : "border-white/12 text-ink/55 hover:border-[#8CC152]/50"}`}
        >
          Correct
        </button>
        {MISUSES.map((m, i) => (
          <button
            key={m.title}
            onClick={() => setMis(i)}
            className={`rounded-full border px-4 py-2 font-sans text-[12px] transition-colors ${mis === i ? "border-rouge bg-rouge/10 text-white" : "border-white/12 text-ink/55 hover:border-rouge/50"}`}
          >
            {m.title}
          </button>
        ))}
      </div>

      {/* anatomy */}
      <div className="mt-8 grid gap-3 border-t border-white/8 pt-6 sm:grid-cols-3">
        {ANATOMY.map((a) => (
          <div key={a.k}>
            <div className="font-serif text-[16px] text-rouge-soft">{a.k}</div>
            <p className="mt-1 text-[13px] leading-relaxed text-ink/60">{a.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
