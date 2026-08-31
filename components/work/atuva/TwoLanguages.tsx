"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PAIRS = [
  { health: "Clinically balanced, nutrient-dense functional snacking.", kitchen: "Real fruit and veg. One ingredient." },
  { health: "0% added sugar. 100% of your recommended daily fruit.", kitchen: "It was already healthy. We made it crunchy." },
  { health: "A superfood source of vitamins, fibre and antioxidants.", kitchen: "It crunches, and that is the whole point." },
];

export default function TwoLanguages() {
  const [kitchen, setKitchen] = useState(true);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/55">Two languages, kept apart</span>
        <div className="inline-flex rounded-full border border-white/12 bg-white/[0.02] p-1">
          <button
            onClick={() => setKitchen(false)}
            className="rounded-full px-4 py-1.5 font-sans text-[12px] uppercase tracking-[0.12em] transition-colors"
            style={{ background: !kitchen ? "rgba(255,255,255,0.08)" : "transparent", color: !kitchen ? "#fff" : "rgba(244,236,239,0.5)" }}
          >
            Health-aisle
          </button>
          <button
            onClick={() => setKitchen(true)}
            className="rounded-full px-4 py-1.5 font-sans text-[12px] uppercase tracking-[0.12em] transition-colors"
            style={{ background: kitchen ? "rgba(232,80,111,0.16)" : "transparent", color: kitchen ? "#fff" : "rgba(244,236,239,0.5)" }}
          >
            Kitchen
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={kitchen ? "k" : "h"}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28 }}
          className="mt-6 space-y-4"
        >
          {PAIRS.map((p, i) => (
            <div key={i} className="border-l-2 pl-5" style={{ borderColor: kitchen ? "rgba(232,80,111,0.5)" : "rgba(255,255,255,0.12)" }}>
              {kitchen ? (
                <p className="font-serif text-[clamp(19px,2.6vw,26px)] italic leading-snug text-ink">{p.kitchen}</p>
              ) : (
                <p className="font-sans text-[clamp(15px,2vw,18px)] leading-relaxed text-ink/50">{p.health}</p>
              )}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      <p className="mt-6 font-sans text-[11px] italic text-ink/40">
        {kitchen
          ? "Plain, concrete, sensory, and it carries no claim risk."
          : "The health-aisle version reads worthy, invites scrutiny, and nobody repeats it to a friend."}
      </p>
    </div>
  );
}
