import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import JsonLd from "@/components/seo/JsonLd";
import { caseStudySchema } from "@/lib/schema";
import ReadingProgress from "@/components/work/mymotor/ReadingProgress";
import BrowserFrame from "@/components/work/manoratham/BrowserFrame";
import Shot from "@/components/work/manoratham/Shot";
import PaletteShowcase from "@/components/work/manoratham/PaletteShowcase";
import TypeSpecimen from "@/components/work/manoratham/TypeSpecimen";
import BookingJourney from "@/components/work/manoratham/BookingJourney";

const OG_DESCRIPTION =
  "A one-week website design for a homely mountain villa stay in Dharamshala: minimalism, earthy tones, and emotion-driven storytelling from discovery to booking.";

export const metadata = {
  title: "Manoratham Villa Stay Website | Neha Thakkar",
  description:
    "A UI and website design case study for Manoratham, a homely villa stay in the mountains of Dharamshala, translating cosy Himalayan calm into an emotional, easy-to-book experience.",
  alternates: { canonical: "/work/manoratham" },
  openGraph: {
    type: "article",
    title: "Manoratham Villa Stay Website",
    description: OG_DESCRIPTION,
    url: "/work/manoratham",
    siteName: "Neha Thakkar",
    locale: "en_US",
    authors: ["Neha Thakkar"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manoratham Villa Stay Website",
    description: OG_DESCRIPTION,
  },
};

// ── Screenshots ──
// Drop the real screenshots into /public/work/manoratham/ and set `src` below
// (e.g. src: "/work/manoratham/hero.jpg"). Until then, warm placeholders show.
type ShotDef = { src?: string; label: string; alt: string };
const SHOTS: Record<string, ShotDef> = {
  hero: { label: "Home / hero", alt: "Manoratham home page hero" },
  story: { label: "The story", alt: "Manoratham story section" },
  rooms: { label: "Rooms", alt: "Manoratham rooms page" },
  gallery: { label: "Gallery", alt: "Manoratham gallery" },
  booking: { label: "Booking", alt: "Manoratham booking screen" },
  mobile: { label: "Mobile", alt: "Manoratham mobile view" },
};

const META = [
  { label: "Services", value: "Website Design" },
  { label: "Tools", value: "Framer, Figma" },
  { label: "Timeline", value: "One week" },
  { label: "Value", value: "Premium hospitality" },
];

const REFLECTIONS = [
  { lead: "Feeling is the feature.", body: "For a place that sells calm, the design's first job was to make you feel it, not to list amenities." },
  { lead: "Restraint reads as luxury.", body: "Earthy tones, white space, and few words let the villa, and the guest, breathe." },
  { lead: "Constraints sharpen decisions.", body: "A single week left room only for the choices that actually carried the mood." },
  { lead: "Emotion and usability are not a trade.", body: "The site feels unhurried and still moves a guest cleanly from discovery to booking." },
];

/* ── presentational helpers ── */
function Prose({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-[720px] px-[6vw] lg:px-0">{children}</div>;
}
function Wide({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-[1060px] px-[6vw] py-[3vh]">{children}</div>;
}
function ChapterHead({ n, eyebrow, children }: { n: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <div className="mb-8 mt-[3vh]">
      <div className="flex items-center gap-3">
        <span className="font-serif text-[15px] italic text-rouge-soft">{n}</span>
        <span className="h-px w-8 bg-rouge/40" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="mt-4 font-serif text-[clamp(28px,4.4vw,44px)] font-normal leading-[1.06]">{children}</h2>
    </div>
  );
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-[clamp(16px,1.7vw,18.5px)] leading-[1.78] text-ink/75">{children}</p>;
}
function Pull({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="my-11 border-l-2 border-rouge/50 pl-6 font-serif text-[clamp(21px,2.9vw,30px)] font-normal italic leading-[1.28] text-ink/90">
      {children}
    </blockquote>
  );
}
function Aside({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <aside className="my-10 rounded-2xl border border-rouge/25 bg-rouge/[0.04] p-6 sm:p-7">
      <span className="eyebrow">{label}</span>
      <p className="mt-3 text-[clamp(15px,1.7vw,17.5px)] leading-[1.7] text-ink/80">{children}</p>
    </aside>
  );
}
function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="font-semibold text-rouge-soft decoration-rouge/40 underline-offset-4 transition-colors hover:text-rouge hover:underline"
    >
      {children}
    </Link>
  );
}
function Rule() {
  return <div className="mx-auto my-[7vh] h-px max-w-[720px] bg-white/8" />;
}

export default function ManorathamCaseStudy() {
  return (
    <article className="pb-[8vh]">
      <JsonLd
        data={caseStudySchema({
          title: "Manoratham Villa Stay Website",
          description:
            "A UI and website design case study for Manoratham, a homely villa stay in the mountains of Dharamshala, blending minimalism with emotion-driven storytelling.",
          path: "work/manoratham",
          datePublished: "2025",
        })}
      />
      <ReadingProgress />

      {/* HERO */}
      <section className="relative overflow-hidden px-[6vw] pb-[8vh] pt-[24vh]">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <Link href="/work" className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/45 transition-colors hover:text-rouge">
              ← All work
            </Link>
            <div className="mt-7 flex items-center gap-3">
              <span className="eyebrow">Case Study</span>
              <span className="h-px w-10 bg-rouge/40" />
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/45">UI Design</span>
            </div>
            <h1 className="mt-6 font-serif text-[clamp(44px,7vw,92px)] font-normal leading-[0.95]">Manoratham</h1>
            <p className="mt-6 max-w-md text-[clamp(17px,2vw,21px)] font-light leading-relaxed text-ink/75">
              A homely villa stay tucked into the mountains of Dharamshala, given a website that feels like the place itself:{" "}
              <span className="italic text-rouge-soft">warm, cosy, and unhurried.</span>
            </p>
            <dl className="mt-11 grid max-w-md grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
              {META.map((m) => (
                <div key={m.label}>
                  <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-rouge-soft/70">{m.label}</dt>
                  <dd className="mt-1.5 font-sans text-[13px] leading-snug text-ink/80">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <BrowserFrame>
              <Shot src={SHOTS.hero.src} label={SHOTS.hero.label} alt={SHOTS.hero.alt} ratioClass="aspect-[16/11]" />
            </BrowserFrame>
          </div>
        </div>
        <div className="mt-14 flex items-center gap-3 text-ink/35">
          <span className="h-10 w-px animate-[cue-pulse_2.4s_ease-in-out_infinite] bg-gradient-to-b from-rouge to-transparent" />
          <span className="font-sans text-[10px] uppercase tracking-[0.24em]">Scroll to read the story</span>
        </div>
      </section>

      <Rule />

      {/* 01 - the brief */}
      <Reveal>
        <Prose>
          <ChapterHead n="01" eyebrow="The brief">Translating a place into a screen</ChapterHead>
          <P>{`Manoratham is a villa stay in the mountains of Dharamshala, a home away from home, cosy and unhurried, the kind of place people go to when they want to slow down. The brief was deceptively simple: create a digital experience that reflects the calm, soulful essence of the villa, where nature, comfort, and design coexist in harmony.`}</P>
          <P>{`The difficulty is that a homely feeling is not a feature. Most stay websites rush you toward a booking. This one had to do the opposite first: make you feel at home in the mountains, and only then, gently, offer a way to stay. All of it inside a one-week sprint.`}</P>
          <Pull>{`Most stay websites rush you toward a booking. This one had to make you feel at home first.`}</Pull>
        </Prose>
      </Reveal>

      <Rule />

      {/* 02 - approach */}
      <Reveal>
        <Prose>
          <ChapterHead n="02" eyebrow="Approach">Minimalism, and emotion-driven storytelling</ChapterHead>
          <P>{`The strategy was restraint. Soft earthy tones, generous white space, and flowing imagery, each page built to immerse rather than inform. The design leans on photography and air, letting the villa speak before the copy does.`}</P>
          <P>{`Underneath the calm, the navigation stays intuitive. A guest can drift through the interiors and landscape, or move straight from discovery to booking without friction. Emotion sets the mood; usability keeps its promise.`}</P>
        </Prose>
      </Reveal>

      <Rule />

      {/* 03 - visual language */}
      <Reveal>
        <Prose>
          <ChapterHead n="03" eyebrow="Visual language">A palette borrowed from the villa</ChapterHead>
          <P>{`The colours were pulled from Manoratham itself: cream walls, pine slopes, terracotta clay, river stone. Warm, muted, and quiet, so the imagery always stays the loudest thing on the page.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <PaletteShowcase />
        </Reveal>
      </Wide>
      <Wide>
        <Reveal>
          <TypeSpecimen />
        </Reveal>
      </Wide>
      <Reveal>
        <Prose>
          <P>{`Type follows the same logic. Playfair Display, a quiet serif, carries the lines meant to be felt; Satoshi, a clean geometric sans, handles everything a guest needs to read, dates, rooms, rates, directions. The Manoratham wordmark itself is set in Samarkan, a Devanagari-styled display face that roots the brand in its Himalayan place.`}</P>
        </Prose>
      </Reveal>

      <Rule />

      {/* 04 - the pages */}
      <Reveal>
        <Prose>
          <ChapterHead n="04" eyebrow="The pages">Every page, an immersion</ChapterHead>
          <P>{`Each screen was composed to place the visitor inside the experience, leading with interiors, landscape views, and the villa's distinct character, rather than with forms and facts.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            <BrowserFrame url="manoratham.in/story">
              <Shot src={SHOTS.story.src} label={SHOTS.story.label} alt={SHOTS.story.alt} />
            </BrowserFrame>
            <BrowserFrame url="manoratham.in/rooms">
              <Shot src={SHOTS.rooms.src} label={SHOTS.rooms.label} alt={SHOTS.rooms.alt} />
            </BrowserFrame>
            <BrowserFrame url="manoratham.in/gallery">
              <Shot src={SHOTS.gallery.src} label={SHOTS.gallery.label} alt={SHOTS.gallery.alt} />
            </BrowserFrame>
            <BrowserFrame url="manoratham.in/book">
              <Shot src={SHOTS.booking.src} label={SHOTS.booking.label} alt={SHOTS.booking.alt} />
            </BrowserFrame>
          </div>
          <p className="mt-4 text-center font-sans text-[11px] italic text-ink/40">
            Screenshots of the live Manoratham site.
          </p>
        </Reveal>
      </Wide>

      <Rule />

      {/* 05 - booking journey */}
      <Reveal>
        <Prose>
          <ChapterHead n="05" eyebrow="The journey">From first breath to booked</ChapterHead>
          <P>{`The path from landing to reservation was kept calm and short, four unhurried moments rather than a funnel to push through.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <BookingJourney />
        </Reveal>
      </Wide>

      <Rule />

      {/* 06 - motion & feel */}
      <Reveal>
        <Prose>
          <ChapterHead n="06" eyebrow="Motion & feel">Built to be felt, not clicked through</ChapterHead>
          <P>{`Because the site was built in Framer, motion is part of the message. Imagery drifts into view as you scroll, sections settle rather than snap, and the whole page breathes at the pace of the place it represents.`}</P>
          <Aside label="The one-week constraint">{`A week is not long to design an entire site. The constraint became the clarity: no room for decoration, only for the few decisions that carried the feeling. Restraint was the strategy and the deadline both.`}</Aside>
        </Prose>
      </Reveal>

      <Rule />

      {/* 07 - outcome */}
      <Reveal>
        <Prose>
          <ChapterHead n="07" eyebrow="Outcome">An invitation, not just an interface</ChapterHead>
          <P>
            {`The result is a website that works as more than a booking tool. By merging aesthetic appeal with usability, it translates the villa's homely philosophy into an `}
            <A href="/reads/human-experience-vs-user-experience">emotional journey</A>
            {`, an invitation to experience the stillness and beauty of Dharamshala.`}
          </P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <BrowserFrame url="manoratham.in">
            <Shot src={SHOTS.hero.src} label="Full home page" alt="Manoratham full home page" ratioClass="aspect-[16/9]" />
          </BrowserFrame>
        </Reveal>
      </Wide>

      <Rule />

      {/* 08 - reflections */}
      <Reveal>
        <Prose>
          <ChapterHead n="08" eyebrow="Reflections">What a one-week sprint reinforced</ChapterHead>
        </Prose>
      </Reveal>
      <Wide>
        <div className="grid gap-4 sm:grid-cols-2">
          {REFLECTIONS.map((r, i) => (
            <Reveal key={r.lead} delay={(i % 2) * 80}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <span className="font-serif text-[15px] italic text-rouge-soft">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-2 font-serif text-[19px] leading-snug text-ink">{r.lead}</h4>
                <p className="mt-2 text-[14px] leading-relaxed text-ink/60">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Wide>

      {/* closing CTA */}
      <Wide>
        <div className="mt-[6vh] flex flex-col items-center gap-6 border-t border-white/10 pt-[7vh] text-center">
          <h2 className="max-w-2xl font-serif text-[clamp(28px,4.5vw,48px)] font-normal italic leading-[1.1]">
            Have a space that deserves a calm, beautiful home online?
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-rouge to-wine-500 px-8 py-4 font-sans text-[12px] uppercase tracking-[0.18em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(232,80,111,0.4)]"
            >
              Start a project →
            </Link>
            <Link href="/work" className="font-sans text-[12px] uppercase tracking-[0.18em] text-ink/60 transition-colors hover:text-rouge-soft">
              ← All work
            </Link>
          </div>
        </div>
      </Wide>
    </article>
  );
}
