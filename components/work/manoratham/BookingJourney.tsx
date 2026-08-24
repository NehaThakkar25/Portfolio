// A light, four-stop journey from landing to booking. Calm by design, this was
// a website, not a product flow, so the emphasis is on ease, not steps.
const STOPS = [
  { n: "01", title: "Arrive", body: "A full-bleed hero sets the mood before a single word is read." },
  { n: "02", title: "Wander", body: "Scroll through interiors, landscape, and the villa's character." },
  { n: "03", title: "Choose a room", body: "Rooms shown as spaces to feel, not rows in a table." },
  { n: "04", title: "Reserve", body: "A booking that stays close at hand, never more than a tap away." },
];

export default function BookingJourney() {
  return (
    <div className="relative">
      <div className="absolute left-[8%] right-[8%] top-[26px] hidden h-px bg-gradient-to-r from-transparent via-rouge/40 to-transparent sm:block" />
      <div className="grid gap-4 sm:grid-cols-4">
        {STOPS.map((s) => (
          <div key={s.n} className="group flex flex-col items-center text-center">
            <span className="relative z-10 grid h-[52px] w-[52px] place-items-center rounded-full border border-rouge/30 bg-ground font-serif text-[15px] italic text-rouge-soft transition-colors duration-300 group-hover:border-rouge group-hover:text-white">
              {s.n}
            </span>
            <h4 className="mt-4 font-serif text-[19px] text-ink">{s.title}</h4>
            <p className="mt-2 max-w-[220px] text-[13.5px] leading-relaxed text-ink/60">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
