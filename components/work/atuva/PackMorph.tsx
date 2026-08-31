"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HEROES } from "@/lib/atuva-brand";

// Real packshots, one per Hero flavour (hosted). Plain <img> so the browser
// loads them directly.
const PACK_IMG: Record<string, string> = {
  Strawberry: "https://i.postimg.cc/pX629yjS/strawberry.png",
  Banana: "https://i.postimg.cc/8P01Fsvw/banana.png",
  Pineapple: "https://i.postimg.cc/VLVYS5tV/pineapple.png",
  Dragonfruit: "https://i.postimg.cc/QxyXBV74/dragonfruit.png",
  Okra: "https://i.postimg.cc/Yqsp4jFd/okra.png",
  Beetroot: "https://i.postimg.cc/zXcJL3hP/beetroot.png",
};

export default function PackMorph() {
  const [sel, setSel] = useState(0);
  const hero = HEROES[sel];

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-white/10 p-6 transition-colors duration-500 sm:p-10"
      style={{ background: `radial-gradient(120% 90% at 50% -10%, ${hero.hex}22, rgba(10,4,7,0) 60%), rgba(255,255,255,0.02)` }}
    >
      <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* the pack */}
        <div className="flex min-h-[320px] items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={hero.name}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PACK_IMG[hero.name]}
                alt={`Atuva ${hero.name} freeze-dried crisps pack`}
                className="h-[300px] w-auto object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)] sm:h-[350px]"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* selector + note */}
        <div>
          <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/55">The signature move</span>
          <h3 className="mt-3 font-serif text-[clamp(24px,3.4vw,34px)] font-normal leading-tight">
            Every pack is cut in the <span className="italic text-rouge-soft">silhouette of the fruit</span> inside it.
          </h3>
          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-ink/60">
            One Hero colour per pack, one die-cut shape per fruit. Pick a flavour and watch the pack become it.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {HEROES.map((h, i) => {
              const active = i === sel;
              return (
                <button
                  key={h.name}
                  onClick={() => setSel(i)}
                  className="flex items-center gap-2 rounded-full border px-3.5 py-2 font-sans text-[12px] transition-all duration-300"
                  style={{
                    borderColor: active ? h.hex : "rgba(255,255,255,0.14)",
                    background: active ? `${h.hex}22` : "transparent",
                    color: active ? "#fff" : "rgba(244,236,239,0.6)",
                    boxShadow: active ? `0 0 22px ${h.hex}55` : "none",
                  }}
                >
                  <span className="h-3 w-3 rounded-full" style={{ background: h.hex }} />
                  {h.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
