"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Shot from "@/components/work/atuva/Shot";

const PHOTOS = [
  { label: "Strawberry macro", alt: "Freeze-dried strawberry crisp macro", src: "https://i.postimg.cc/Hn0BqJgj/strawberry-macro.png" },
  { label: "Carrot macro", alt: "Freeze-dried carrot crisp macro", src: "https://i.postimg.cc/90PJ64hV/carrot-macro.png" },
  { label: "Snacking", alt: "Atuva being eaten at home", src: "https://i.postimg.cc/kGNf0VmB/snacking.png" },
  { label: "Lunch bag", alt: "Atuva in a lunch bag", src: "https://i.postimg.cc/mk38vcsP/lunchbag.png" },
];

const RULES = {
  Always: [
    "Macro-close enough to see the structure",
    "Visible crunch, broken edges, shards",
    "Natural, irregular slices",
    "Soft directional shadows",
    "Clean Shell or sand backgrounds",
  ],
  Never: [
    "Water droplets or syrup, the product is dry",
    "Glossy, candied styling",
    "Perfectly uniform slices",
    "Hard shadows or coloured gels",
    "Props that outnumber the product",
  ],
};

export default function PhotoDirection() {
  const [mode, setMode] = useState<"Always" | "Never">("Always");
  const good = mode === "Always";

  return (
    <div>
      {/* toggle */}
      <div className="mb-6 flex justify-center">
        <div className="inline-flex rounded-full border border-white/12 bg-white/[0.02] p-1">
          {(["Always", "Never"] as const).map((m) => {
            const active = mode === m;
            const tone = m === "Always" ? "#8CC152" : "#F75454";
            return (
              <button
                key={m}
                onClick={() => setMode(m)}
                className="rounded-full px-6 py-2 font-sans text-[12px] uppercase tracking-[0.14em] transition-colors"
                style={{ background: active ? `${tone}1f` : "transparent", color: active ? "#fff" : "rgba(244,236,239,0.55)" }}
              >
                {m}
              </button>
            );
          })}
        </div>
      </div>

      {/* rules */}
      <AnimatePresence mode="wait">
        <motion.ul
          key={mode}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mx-auto mb-8 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-2.5"
        >
          {RULES[mode].map((r) => (
            <li key={r} className="flex items-center gap-2 text-[13.5px] text-ink/75">
              <span
                className="grid h-4 w-4 shrink-0 place-items-center rounded-full text-[10px] text-white"
                style={{ background: good ? "#5f9e2e" : "#d13b3b" }}
              >
                {good ? "✓" : "✕"}
              </span>
              {r}
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>

      {/* photos (the reference for how "Always" looks) */}
      <div
        className="grid grid-cols-2 gap-4 transition-all duration-500 sm:grid-cols-4"
        style={{ filter: good ? "none" : "grayscale(0.85) contrast(0.95)", opacity: good ? 1 : 0.55 }}
      >
        {PHOTOS.map((p) => (
          <Shot key={p.label} src={p.src} label={p.label} alt={p.alt} />
        ))}
      </div>
      <p className="mt-4 text-center font-sans text-[11px] italic text-ink/40">
        {good ? "Shot right: macro, dry, and honest." : "Everything above is what the shots deliberately avoid."}
      </p>
    </div>
  );
}
