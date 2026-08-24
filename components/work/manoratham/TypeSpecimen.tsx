import { satoshi, samarkan } from "@/lib/manoratham-fonts";

// The type system: the Samarkan wordmark, Playfair Display for feeling, Satoshi
// for clarity, all rendered in the real fonts used on the Manoratham site.
export default function TypeSpecimen() {
  return (
    <div className="space-y-4">
      {/* wordmark */}
      <div className="rounded-3xl p-7" style={{ background: "#f2ead9", color: "#33291f" }}>
        <div className="flex items-baseline justify-between">
          <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#8a7a5f]">Logo · Samarkan</span>
          <span className="font-sans text-[11px] text-[#8a7a5f]">Wordmark</span>
        </div>
        <div className={`${samarkan.className} mt-4 text-[clamp(44px,9vw,84px)] leading-none`}>manoratham</div>
        <p className="mt-4 font-sans text-[12px] text-[#8a7a5f]">
          Set in Samarkan, a Devanagari-styled display face that roots the brand in its Himalayan place.
        </p>
      </div>

      {/* display + body */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl p-7" style={{ background: "#f2ead9", color: "#33291f" }}>
          <div className="flex items-baseline justify-between">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#8a7a5f]">Display · Playfair Display</span>
            <span className="font-sans text-[11px] text-[#8a7a5f]">Feeling</span>
          </div>
          <div className="mt-4 font-serif text-[64px] leading-none">Aa</div>
          <div className="mt-4 font-serif text-[26px] italic leading-tight">Where the mountains exhale</div>
          <p className="mt-3 font-sans text-[12px] text-[#8a7a5f]">For the lines meant to be felt.</p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-7">
          <div className="flex items-baseline justify-between">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-rouge-soft/70">Body · Satoshi</span>
            <span className="font-sans text-[11px] text-ink/40">Clarity</span>
          </div>
          <div className={`${satoshi.className} mt-4 text-[64px] font-light leading-none text-ink`}>Aa</div>
          <p className={`${satoshi.className} mt-4 text-[15px] leading-relaxed text-ink/70`}>
            Everything a guest needs to read, dates, rooms, rates, directions, set in a calm, legible sans that never competes with the imagery.
          </p>
        </div>
      </div>
    </div>
  );
}
