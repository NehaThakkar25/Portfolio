import { bricolage, lato } from "@/lib/atuva-fonts";

// Two families, three roles, rendered in the real open-source typefaces.
export default function TypeSpecimen() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {/* display */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-7">
        <div className="flex items-baseline justify-between">
          <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-rouge-soft/70">Display</span>
          <span className="font-sans text-[11px] text-ink/40">Bricolage Grotesque</span>
        </div>
        <div className={bricolage.className} style={{ fontWeight: 800, fontSize: 76, lineHeight: 1, marginTop: 14 }}>
          Aa
        </div>
        <div className={bricolage.className} style={{ fontWeight: 800, fontSize: 26, textTransform: "uppercase", marginTop: 14, letterSpacing: "0.01em" }}>
          Strawberry
        </div>
        <p className="mt-3 font-sans text-[12px] text-ink/50">Logo, headlines, flavour names, pack front.</p>
      </div>

      {/* body */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-7">
        <div className="flex items-baseline justify-between">
          <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-rouge-soft/70">Body</span>
          <span className="font-sans text-[11px] text-ink/40">Lato</span>
        </div>
        <div className={lato.className} style={{ fontWeight: 400, fontSize: 76, lineHeight: 1, marginTop: 14 }}>
          Aa
        </div>
        <p className={lato.className} style={{ fontSize: 15, lineHeight: 1.6, marginTop: 16, color: "rgba(244,236,239,0.72)" }}>
          Real fruit and vegetables, freeze-dried until they crunch. One ingredient, nothing to read twice.
        </p>
        <p className="mt-3 font-sans text-[12px] text-ink/50">Product copy, web, and listings.</p>
      </div>

      {/* data */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-7">
        <div className="flex items-baseline justify-between">
          <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-rouge-soft/70">Data</span>
          <span className="font-sans text-[11px] text-ink/40">Lato · tabular</span>
        </div>
        <div className={lato.className} style={{ fontWeight: 700, fontSize: 58, lineHeight: 1, marginTop: 14, fontVariantNumeric: "tabular-nums" }}>
          0123
        </div>
        <div className={lato.className} style={{ fontSize: 13, lineHeight: 1.7, marginTop: 16, color: "rgba(244,236,239,0.72)", fontVariantNumeric: "tabular-nums" }}>
          Energy 372 kcal · Protein 4.1 g · Net wt. 20 g
        </div>
        <p className="mt-3 font-sans text-[12px] text-ink/50">Nutrition panels, weights, barcode.</p>
      </div>
    </div>
  );
}
