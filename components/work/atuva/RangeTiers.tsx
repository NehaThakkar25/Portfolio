import { TIERS } from "@/lib/atuva-brand";

// Three tiers: Familiar pays the bills, Indian builds distinctiveness, Unexpected
// is the reason anyone tells a friend.
export default function RangeTiers() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {TIERS.map((t) => (
        <div
          key={t.name}
          className="flex flex-col rounded-3xl border-2 bg-white/[0.02] p-6 transition-transform duration-300 hover:-translate-y-1"
          style={{ borderColor: `${t.color}66` }}
        >
          <div className="flex items-center gap-2.5">
            <span className="h-3 w-3 rounded-full" style={{ background: t.color }} />
            <h3 className="font-serif text-[22px] text-ink">{t.name}</h3>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {t.items.map((it) => (
              <span
                key={it}
                className="rounded-full px-3 py-1.5 font-sans text-[12.5px]"
                style={{ background: `${t.color}1f`, color: "rgba(244,236,239,0.9)" }}
              >
                {it}
              </span>
            ))}
          </div>
          <p className="mt-5 text-[13.5px] leading-relaxed text-ink/60">{t.note}</p>
        </div>
      ))}
    </div>
  );
}
