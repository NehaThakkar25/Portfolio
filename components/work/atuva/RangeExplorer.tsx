"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TIERS } from "@/lib/atuva-brand";

const ROLE: Record<string, string> = {
  Familiar: "Pays the bills",
  Indian: "Builds distinctiveness",
  Unexpected: "The reason anyone tells a friend",
};

export default function RangeExplorer() {
  const [sel, setSel] = useState(2); // start on Unexpected, the one that is the brand
  const t = TIERS[sel];

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      {/* tabs */}
      <div className="flex flex-wrap gap-2.5">
        {TIERS.map((tier, i) => {
          const active = i === sel;
          return (
            <button
              key={tier.name}
              onClick={() => setSel(i)}
              className="flex items-center gap-2 rounded-full border px-4 py-2 font-sans text-[13px] transition-all duration-300"
              style={{
                borderColor: active ? tier.color : "rgba(255,255,255,0.14)",
                background: active ? `${tier.color}22` : "transparent",
                color: active ? "#fff" : "rgba(244,236,239,0.6)",
                boxShadow: active ? `0 0 22px ${tier.color}55` : "none",
              }}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: tier.color }} />
              {tier.name}
            </button>
          );
        })}
      </div>

      {/* detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={t.name}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="mt-8"
        >
          <span className="font-sans text-[11px] uppercase tracking-[0.2em]" style={{ color: t.color }}>
            {ROLE[t.name]}
          </span>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {t.items.map((it, i) => (
              <motion.span
                key={it}
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.08 + i * 0.07, duration: 0.3 }}
                className="rounded-full px-4 py-2 font-serif text-[16px]"
                style={{ background: `${t.color}22`, border: `1px solid ${t.color}66`, color: "#fff" }}
              >
                {it}
              </motion.span>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-[14px] leading-relaxed text-ink/65">{t.note}</p>
        </motion.div>
      </AnimatePresence>

      <p className="mt-6 border-t border-white/8 pt-5 font-sans text-[11px] italic text-ink/40">
        The first tier pays the bills, the second builds distinctiveness, the third is the reason anyone tells a friend.
      </p>
    </div>
  );
}
