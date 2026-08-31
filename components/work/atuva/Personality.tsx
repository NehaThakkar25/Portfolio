"use client";

import { useState } from "react";
import { PERSONALITY } from "@/lib/atuva-brand";

export default function Personality() {
  const [on, setOn] = useState<Record<string, boolean>>({});
  const count = PERSONALITY.filter((t) => on[t.name]).length;
  const passes = count >= 3;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/55">Five traits</span>
        <span className="font-sans text-[11px] italic text-ink/40">Carry at least three, or it isn&rsquo;t Atuva yet.</span>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {PERSONALITY.map((t) => {
          const active = !!on[t.name];
          return (
            <button
              key={t.name}
              onClick={() => setOn((p) => ({ ...p, [t.name]: !p[t.name] }))}
              className="rounded-2xl border-2 p-4 text-left transition-all duration-300"
              style={{
                borderColor: active ? t.color : "rgba(255,255,255,0.1)",
                background: active ? `${t.color}1a` : "rgba(255,255,255,0.02)",
                boxShadow: active ? `0 0 22px ${t.color}44` : "none",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-[17px] leading-tight text-ink">{t.name}</span>
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: active ? t.color : "rgba(255,255,255,0.2)" }} />
              </div>
              <p className="mt-2 text-[12.5px] leading-relaxed text-ink/60">{t.body}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <span className="font-sans text-[12px] uppercase tracking-[0.16em] text-ink/45 tabular-nums">{count} / 5 carried</span>
        <span
          className="rounded-full px-4 py-1.5 font-sans text-[11px] uppercase tracking-[0.14em] transition-colors"
          style={{ background: passes ? "rgba(140,193,82,0.15)" : "rgba(255,255,255,0.04)", color: passes ? "#a7d06a" : "rgba(244,236,239,0.5)" }}
        >
          {passes ? "This is Atuva ✓" : "Not Atuva yet"}
        </span>
      </div>

      <p className="mt-5 text-center font-sans text-[11px] italic text-ink/40">
        Naturally indulgent is the one that does the work, wholesome without it reads worthy; indulgent without it reads like confectionery.
      </p>
    </div>
  );
}
