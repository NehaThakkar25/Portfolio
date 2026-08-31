import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import JsonLd from "@/components/seo/JsonLd";
import { caseStudySchema } from "@/lib/schema";
import ReadingProgress from "@/components/work/mymotor/ReadingProgress";
import Hero from "@/components/work/atuva/Hero";
import PackMorph from "@/components/work/atuva/PackMorph";
import ColorSystem from "@/components/work/atuva/ColorSystem";
import LogoLab from "@/components/work/atuva/LogoLab";
import TypeTester from "@/components/work/atuva/TypeTester";
import Personality from "@/components/work/atuva/Personality";
import RangeExplorer from "@/components/work/atuva/RangeExplorer";
import PhotoDirection from "@/components/work/atuva/PhotoDirection";
import TwoLanguages from "@/components/work/atuva/TwoLanguages";

const OG_DESCRIPTION =
  "A full brand identity for a freeze-dried fruit and veg crisp brand: strategy, a plum-and-fruit colour system, an optically-tuned wordmark, and packs die-cut into the produce inside them.";

export const metadata = {
  title: "Atuva Brand Identity | Neha Thakkar",
  description:
    "A branding and packaging case study for Atuva, a freeze-dried fruit and veg crisp brand: the crunch positioning, the plum-and-fruit colour system, the wordmark, and the die-cut pack.",
  alternates: { canonical: "/work/atuva" },
  openGraph: {
    type: "article",
    title: "Atuva Brand Identity",
    description: OG_DESCRIPTION,
    url: "/work/atuva",
    siteName: "Neha Thakkar",
    locale: "en_US",
    authors: ["Neha Thakkar"],
  },
  twitter: { card: "summary_large_image", title: "Atuva Brand Identity", description: OG_DESCRIPTION },
};

const REFLECTIONS = [
  { lead: "Distinctiveness beats decoration.", body: "A die-cut silhouette and a constant plum block do more to build recognition than any surface pattern could." },
  { lead: "Constraints keep it coherent.", body: "One Hero per pack, only Plum 600 for the mark, rosy sands not beige, the rules are what let six loud packs read as one brand." },
  { lead: "The strategy is the design.", body: "“We made it crunchier” decides the photography, the copy, and even which fruits earn a place in the range." },
  { lead: "Build for scale.", body: "Open-source type and a one-die-per-fruit logic let the system grow from strawberry to bitter gourd without breaking." },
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
function Rule() {
  return <div className="mx-auto my-[7vh] h-px max-w-[720px] bg-white/8" />;
}

export default function AtuvaCaseStudy() {
  return (
    <article className="pb-[8vh]">
      <JsonLd
        data={caseStudySchema({
          title: "Atuva Brand Identity",
          description:
            "A branding and packaging case study for Atuva, a freeze-dried fruit and veg crisp brand, blending a crunch-led strategy with a plum-and-fruit visual system.",
          path: "work/atuva",
          datePublished: "2026",
        })}
      />
      <ReadingProgress />
      <Hero />

      <Rule />

      {/* 01 the idea */}
      <Reveal>
        <Prose>
          <ChapterHead n="01" eyebrow="The idea">Fruit and veg didn&rsquo;t lose on nutrition. They lost on crunch.</ChapterHead>
          <P>{`Before any colour or logo, there was one question to settle: why does anyone walk past fruit? Not because they weighed up their health and chose against it, but because chips are crunchy, dry, hand-held and ready, while everything that grows needs washing, cutting, a fridge, and eating before Thursday.`}</P>
          <P>{`That reframed the whole brief. This was a format problem, not a willpower problem, so the brand had to fix the format and leave the food completely alone: real fruit and vegetables, freeze-dried until they crunch. One ingredient, no fridge, no spoiling, no sticky hands. Crunch over cure became the lens for every decision after it.`}</P>
          <Pull>{`The real competitor was never other healthy snacks. It was the packet of chips someone almost reached for instead.`}</Pull>
        </Prose>
      </Reveal>

      <Rule />

      {/* 02 positioning */}
      <Reveal>
        <Prose>
          <ChapterHead n="02" eyebrow="Positioning">We didn&rsquo;t just make it healthier. We made it crunchier.</ChapterHead>
          <P>{`One line had to carry the whole strategy, so it was worth pulling apart until it did two jobs at once. Crunch is the reason to try, immediate, sensory, and describable to a friend in a single sentence. Range is the reason to return, because crunch is copyable within a year, but okra, chikoo and dragonfruit under one brand is not.`}</P>
          <P>{`Kept in plain kitchen language and in denial form, it was already healthy, just made crunchy, it stays concrete and sidesteps claim risk. From there, every design decision had to earn its place against that single promise.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <TwoLanguages />
        </Reveal>
      </Wide>

      <Rule />

      {/* 03 die-cut pack */}
      <Reveal>
        <Prose>
          <ChapterHead n="03" eyebrow="The distinctive asset">A pack shaped like the produce inside</ChapterHead>
          <P>{`The decision that mattered most was a single rule, and it became the brand's primary distinctive asset: every pack is die-cut in the silhouette of the fruit it holds. A strawberry pouch is strawberry-shaped, leafy crown and all. One Hero colour carries the flavour and the plum block carries the brand, so the shape itself does the talking on shelf.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <PackMorph />
        </Reveal>
      </Wide>
      <Reveal>
        <Prose>
          <P>{`The rule had to survive real production, so it runs across three formats: a 5g flat pouch for the kirana hook-strip, a 10g flat pouch as the main SKU, and a 20g contour-cut stand-up with a zipper. Tying the die to the fruit rather than the size lets the shape scale without multiplying tooling.`}</P>
        </Prose>
      </Reveal>

      <Rule />

      {/* 04 colour */}
      <Reveal>
        <Prose>
          <ChapterHead n="04" eyebrow="Colour">One plum, six fruits, rosy sands</ChapterHead>
          <P>{`The hardest constraint was making very different packs still read as one brand. The answer was to anchor everything to a single Atuva Plum, present on every pack regardless of flavour, sitting at the deep, desaturated end of the same arc as the fruit. Each flavour then gets exactly one Hero accent, never two, because the real risk isn't colours clashing, it's using them all at once and reading like a discount carnival.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <ColorSystem />
        </Reveal>
      </Wide>
      <Reveal>
        <Prose>
          <P>{`Even the neutrals lean rosy rather than beige. A warm beige shares a hue with Pineapple and would look like a washed-out flavour, so the sands sit on the plum side of the arc instead, reading as quiet relatives of the brand colour.`}</P>
        </Prose>
      </Reveal>

      <Rule />

      {/* 05 logo */}
      <Reveal>
        <Prose>
          <ChapterHead n="05" eyebrow="Logo">A wordmark you&rsquo;re not allowed to re-typeset</ChapterHead>
          <P>{`The mark is lowercase so it reads friendlier, with two leaves growing out of it where a fruit's leaves would sit, a universal cue for produce. The fiddly hours went where brands are quietly won: optical corrections baked into the vector so the round letters overshoot, the v narrows, and the descriptor sits by eye rather than by rule. The one rule for everyone downstream, never rebuild it from the font file, always place the supplied asset.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <LogoLab />
        </Reveal>
      </Wide>

      <Rule />

      {/* 06 type */}
      <Reveal>
        <Prose>
          <ChapterHead n="06" eyebrow="Type">Two families, three roles</ChapterHead>
          <P>{`Bricolage Grotesque carries the logo, headlines and flavour names; Lato handles body copy and the nutrition panel's tabular figures. Both were chosen deliberately for being open-source and free for commercial use including packaging, so the brand can scale across SKUs without a licence bill quietly draining it.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <TypeTester />
        </Reveal>
      </Wide>

      <Rule />

      {/* 07 personality */}
      <Reveal>
        <Prose>
          <ChapterHead n="07" eyebrow="Personality">Five traits, and a trap</ChapterHead>
          <P>{`To keep the brand from drifting as it grows, it comes down to five traits and a test: if a piece of work doesn't carry at least three of them, it isn't Atuva yet. The trap to guard against is childishness, the moment playfulness turns into mascots or baby-talk, the price ceiling drops and the adult occasion is gone. So the play lives in shape, colour and wit, never in talking down.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <Personality />
        </Reveal>
      </Wide>

      <Rule />

      {/* 08 range */}
      <Reveal>
        <Prose>
          <ChapterHead n="08" eyebrow="Range">Everything that grows</ChapterHead>
          <P>{`The range runs in three tiers so it can earn its keep and still surprise. Familiar produce pays the bills, Indian produce builds distinctiveness, and the unexpected tier is the reason anyone tells a friend. One line held firmly: vegetables are not a sub-brand, under Atuva a vegetable is simply a chip.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <RangeExplorer />
        </Reveal>
      </Wide>

      <Rule />

      {/* 09 photography */}
      <Reveal>
        <Prose>
          <ChapterHead n="09" eyebrow="Art direction">The crunch is the product</ChapterHead>
          <P>{`The art direction follows one idea, the crunch is the product, so photography exists to make texture visible: macro-close, broken edges and shards, natural irregular slices, soft directional shadows on a clean Shell or sand ground. Water droplets and syrup styling are ruled out because the product is dry, and props never outnumber it. Lifestyle is real hands in real Indian contexts, the product being eaten, not displayed.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <PhotoDirection />
        </Reveal>
      </Wide>

      <Rule />

      {/* 10 the system together */}
      <Reveal>
        <Prose>
          <ChapterHead n="10" eyebrow="In one system">Loud packs, one brand</ChapterHead>
          <P>{`Pulled together, every part does one job: the plum block, the Hero accents, the die-cut silhouette and the leaf-topped wordmark let a shelf of very different flavours read instantly as one family. The distinctiveness is structural rather than decorative by design, because that is what lets it hold as the range grows from strawberry to bitter gourd.`}</P>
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
            Have a brand that deserves a system this considered?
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
