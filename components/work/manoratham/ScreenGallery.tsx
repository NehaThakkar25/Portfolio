"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BrowserFrame from "@/components/work/manoratham/BrowserFrame";
import Shot from "@/components/work/manoratham/Shot";

// The live pages, one large frame at a time.
const SCREENS = [
  { key: "story", label: "Story", url: "villa.manoratham.com/story", src: "https://i.postimg.cc/YSY984j5/the-story.png", alt: "Manoratham story page" },
  { key: "rooms", label: "Rooms", url: "villa.manoratham.com/rooms", src: "https://i.postimg.cc/N0mMbyLN/rooms.png", alt: "Manoratham rooms page" },
  { key: "amenities", label: "Amenities", url: "villa.manoratham.com/amenities", src: "https://i.postimg.cc/JhZnKytP/ameneties.png", alt: "Manoratham amenities page" },
  { key: "booking", label: "Booking", url: "villa.manoratham.com/book", src: "https://i.postimg.cc/pLyk9vyd/booking.png", alt: "Manoratham booking page" },
];

export default function ScreenGallery() {
  const [sel, setSel] = useState(0);
  const s = SCREENS[sel];

  return (
    <div>
      {/* tabs */}
      <div className="mb-6 flex flex-wrap justify-center gap-2.5">
        {SCREENS.map((sc, i) => {
          const active = i === sel;
          return (
            <button
              key={sc.key}
              onClick={() => setSel(i)}
              className={`rounded-full border px-5 py-2 font-sans text-[12px] uppercase tracking-[0.14em] transition-all duration-300 ${
                active ? "border-rouge bg-rouge/10 text-white" : "border-white/12 text-ink/55 hover:border-rouge/40 hover:text-ink"
              }`}
            >
              {sc.label}
            </button>
          );
        })}
      </div>

      {/* the framed screen */}
      <AnimatePresence mode="wait">
        <motion.div
          key={s.key}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <BrowserFrame url={s.url}>
            <Shot src={s.src} label={s.label} alt={s.alt} ratioClass="aspect-[16/10]" />
          </BrowserFrame>
        </motion.div>
      </AnimatePresence>

      <p className="mt-4 text-center font-sans text-[11px] italic text-ink/40">
        Every page, an immersion, tap through the live screens.
      </p>
    </div>
  );
}
