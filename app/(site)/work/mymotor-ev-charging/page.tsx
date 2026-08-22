import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import ReadingProgress from "@/components/work/mymotor/ReadingProgress";
import Hero from "@/components/work/mymotor/Hero";
import DecisionScale from "@/components/work/mymotor/DecisionScale";
import ResearchPriority from "@/components/work/mymotor/ResearchPriority";
import JourneyMap from "@/components/work/mymotor/JourneyMap";
import MapDiscovery from "@/components/work/mymotor/MapDiscovery";
import Lifecycle from "@/components/work/mymotor/Lifecycle";
import Metrics from "@/components/work/mymotor/Metrics";
import JsonLd from "@/components/seo/JsonLd";
import { caseStudySchema } from "@/lib/schema";

const OG_DESCRIPTION =
  "How a business bet became a shipped feature: the go/no-go call, research, journey mapping, discovery psychology, the charging lifecycle, and post-launch monitoring.";

export const metadata = {
  title: "Designing EV Charging Inside MyMotor | Neha Thakkar",
  description:
    "A product design case study: pressure-testing, researching, designing, and shipping EV charging as a feature inside the MyMotor vehicle super-app.",
  alternates: { canonical: "/work/mymotor-ev-charging" },
  openGraph: {
    type: "article",
    title: "Designing EV Charging Inside MyMotor",
    description: OG_DESCRIPTION,
    url: "/work/mymotor-ev-charging",
    siteName: "Neha Thakkar",
    locale: "en_US",
    authors: ["Neha Thakkar"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Designing EV Charging Inside MyMotor",
    description: OG_DESCRIPTION,
  },
};

/* ── presentational helpers (server-safe) ── */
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
function Sub({ children }: { children: React.ReactNode }) {
  return <h3 className="mt-11 font-serif text-[clamp(20px,2.6vw,26px)] font-normal italic text-rouge-soft">{children}</h3>;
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

const MODULE_PARTS = [
  "Discovery experience",
  "Session lifecycle",
  "EV Wallet",
  "Session history",
  "Partner network",
  "Educational guide",
  "Onboarding journey",
];
const THE_WORK = [
  "Problem framing",
  "Competitive research",
  "User research",
  "Journey & flow mapping",
  "Interaction & visual design",
  "Prototyping",
  "Stakeholder presentation",
  "Developer handoff",
  "Analytics annotation",
  "Post-launch monitoring",
];

const SUPPORTING = [
  { name: "EV Wallet", body: "Add and top up money held inside the app, so a session can be paid for without friction at the moment of charging." },
  { name: "Session History", body: "The summaries of active and past charging sessions, a durable record users can return to." },
  { name: "Our Network", body: "The partnered charge point operator networks, names and logos, so users understand the coverage behind the feature." },
  { name: "Pin anatomy guide", body: "A guide that teaches users how to read the pins, turning dense information into something legible rather than cryptic." },
];

const LESSONS = [
  { lead: "Start with “should we,” not “how.”", body: "The most important design decision was made before any design happened. Interrogating whether the feature deserved to exist, and being honest about MyMotor’s real advantage of context over a standalone competitor, set the direction for everything after it." },
  { lead: "Research is only useful once it is prioritised.", body: "Gathering competitor insights and user frustrations was half the job. Ordering them into major pains to solve first and minor ones to solve later is what turned a pile of findings into a plan." },
  { lead: "Design the moment that carries the most weight first.", body: "Discovery was where the user’s time and anxiety concentrated, so it was cracked before anything downstream. Anchoring it in the psychology of what the mind checks first, availability and compatible speed, meant the map was engineered around a real need rather than decorated." },
  { lead: "Edge cases are the feature.", body: "In a flow that depends on physical hardware across many networks, the normal path is the easy part. The design value lived in the sessions that stalled, faulted, or dropped, and in handling them with grace." },
  { lead: "Design the handoff and the measurement, not just the screens.", body: "Annotating technical notes, analytics events, and JIRA tickets with linked Figma files is what let the design survive contact with engineering, and what made post-launch improvement possible instead of guesswork." },
  { lead: "Ship is the middle, not the end.", body: "Watching the funnels and fixing what broke, one issue at a time, was treated as part of the design work, because a feature that depends on the real world is never finished at launch." },
];

const TAKEAWAYS = [
  { lead: "The feature earned its place through context, not features.", body: "MyMotor could not out-build a standalone charging app, so it competed where it was strong: the user was already there and already trusted the product." },
  { lead: "The go or no-go decision was the first design act.", body: "Pros, cons, segment strategy, retention, and a real market gap were weighed before any screen existed." },
  { lead: "Two research efforts, one prioritised picture.", body: "Competitive analysis and direct calls with real EV-owning users were merged and ordered into major versus minor pains." },
  { lead: "Discovery was designed around psychology.", body: "Availability and compatible charging speed are the two questions a driver’s mind asks first, so the map and pins were built to answer them at a glance." },
  { lead: "The lifecycle was built stage by stage, edge cases included.", body: "Discovery, session setup, active charging, and post-session were each resolved in order, with real-world failures treated as core." },
  { lead: "Handoff and measurement were designed deliberately.", body: "Technical notes, analytics events, and linked JIRA tickets made the design survive production and improve after launch." },
];

export default function MyMotorCaseStudy() {
  return (
    <article className="pb-[8vh]">
      <JsonLd
        data={caseStudySchema({
          title: "Designing EV Charging Inside MyMotor",
          description:
            "A product design case study on turning a business bet into a shipped EV charging feature inside the MyMotor vehicle super-app.",
          path: "work/mymotor-ev-charging",
          datePublished: "2025",
        })}
      />
      <ReadingProgress />
      <Hero />

      {/* 01 - Overview */}
      <Reveal>
        <Prose>
          <ChapterHead n="01" eyebrow="Overview">A feature, not an app</ChapterHead>
          <P>{`The goal was to bring EV charging into MyMotor as a feature, not as a standalone product. Every serious EV charging app on the market is exactly that: an entire application whose sole reason to exist is finding a charger and paying for a session. MyMotor was proposing something different. Charging would sit alongside everything else the app already did, one module among many, sharing space with the rest of a vehicle owner’s life.`}</P>
          <P>{`That framing shaped every decision that followed. A standalone charging app can demand the user’s full attention and assume charging is the reason they opened the app. A feature cannot. It has to earn its place, orient a user quickly, and get out of the way. The work spanned the full arc: the initial go or no-go decision, competitive and user research, journey mapping with the product manager, the core design challenge of charger discovery on a map, the end-to-end charging flow with its edge cases, a set of supporting components, onboarding, developer handoff, and post-launch monitoring.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-ink/45">The rival</span>
              <h4 className="mt-2 font-serif text-[20px] text-ink">A standalone charging app</h4>
              <p className="mt-2 text-[14px] leading-relaxed text-ink/60">{`Its entire reason to exist is charging. It can demand full attention and assume that is why you opened it.`}</p>
            </div>
            <div className="rounded-2xl border border-rouge/30 bg-rouge/[0.05] p-6">
              <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-rouge-soft">The brief</span>
              <h4 className="mt-2 font-serif text-[20px] text-ink">Charging inside MyMotor</h4>
              <p className="mt-2 text-[14px] leading-relaxed text-ink/70">{`One module among many. It has to earn its place, orient quickly, and get out of the way.`}</p>
            </div>
          </div>
        </Reveal>
      </Wide>

      <Rule />

      {/* 02 - Problem */}
      <Reveal>
        <Prose>
          <ChapterHead n="02" eyebrow="The first question">Should this feature exist at all?</ChapterHead>
          <P>{`Before a single screen was sketched, the team sat with the uncomfortable first question. Not “how do we build EV charging,” but “should we build it at all, and why us?”`}</P>
          <P>{`The skeptical case was strong. The competitors who owned EV charging in the B2C space were pure-play charging apps. That was their entire product, their entire team, their entire roadmap. MyMotor would be adding charging as one feature inside a broad app, competing on a surface where rivals were spending everything they had. It is a reasonable place to hesitate.`}</P>
          <P>
            {`So the team did the unglamorous thing and listed the pros and cons out loud, weighing the business goals against `}
            <A href="/reads/user-wants-vs-user-needs-vs-business-needs">the user need</A>
            {` rather than falling in love with the idea. Several threads converged on a yes.`}
          </P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <DecisionScale />
        </Reveal>
      </Wide>
      <Reveal>
        <Prose>
          <P>{`The first was strategic segmentation. MyMotor served vehicle owners broadly, but EV owners were a distinct, growing, and underserved segment. Charging was the single most frequent, most emotionally charged interaction an EV owner has with their vehicle. Owning that moment meant owning a relationship with a user segment the product wanted to go deep on, rather than serve at arm’s length.`}</P>
          <P>{`The second was retention. Charging is not a once-a-year event like renewing insurance. It is a weekly, sometimes daily, ritual. A feature a user returns to that often is a retention engine, a reason to keep the app on the home screen and open it out of habit rather than obligation. For a product that mostly handled infrequent administrative tasks, a high-frequency reason to return was valuable on its own terms.`}</P>
          <P>{`The third was a real, unsolved experience gap. The market was full of charging apps, and it was also full of frustrated charging users. The pain was not that charging apps did not exist. The pain was that using them was tiring, fragmented, and anxiety-inducing. There was room to do it better, and doing it better inside an app users already trusted for the rest of their vehicle life was a genuine advantage, not a handicap.`}</P>
          <P>{`The verdict was to proceed. Not because EV charging was fashionable, but because it served the business, captured a priority segment in depth, built durable retention, and answered a pain point the market had left open.`}</P>
          <Aside label="The reframe that mattered">{`MyMotor was never going to out-feature a dedicated charging app. It did not need to. Its advantage was context. The user was already there, already trusted the product with their vehicle, and did not want a thirteenth app on their phone. The design brief, quietly, became: make charging feel native to a life you already manage here.`}</Aside>
        </Prose>
      </Reveal>

      <Rule />

      {/* 03 - Role & scope */}
      <Reveal>
        <Prose>
          <ChapterHead n="03" eyebrow="Role & scope">One designer, a full sub-product</ChapterHead>
          <P>{`The work described here was led end to end by a single experience and product designer, in close partnership with the product manager and, later, the engineering and QA teams. The scope covered problem framing, competitive research, primary user research, journey and flow mapping, interaction and visual design across every screen in the module, prototyping, stakeholder presentation, developer handoff with technical and analytics annotations, and post-launch metric monitoring.`}</P>
          <P>{`The module was not a single screen. It was a full sub-product living inside a larger app: a discovery experience, a session lifecycle, a wallet, a history, a partner network directory, an educational guide, and an onboarding journey. The challenge was to design all of it to feel like one coherent feature that still belonged to MyMotor.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-rouge-soft/70">The module</span>
              <div className="mt-4 flex flex-wrap gap-2">
                {MODULE_PARTS.map((m) => (
                  <span key={m} className="rounded-full border border-rouge/25 bg-rouge/[0.05] px-3 py-1.5 text-[12.5px] text-ink/80">{m}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-ink/45">The work</span>
              <div className="mt-4 flex flex-wrap gap-2">
                {THE_WORK.map((m) => (
                  <span key={m} className="rounded-full border border-white/12 px-3 py-1.5 text-[12.5px] text-ink/65">{m}</span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Wide>

      <Rule />

      {/* 04 - Research */}
      <Reveal>
        <Prose>
          <ChapterHead n="04" eyebrow="Research">The market, and the human</ChapterHead>
          <P>{`With the decision made, the work turned to understanding the territory before touching it. This split into two distinct research efforts, one outward and one inward.`}</P>
          <Sub>Mapping the competitive landscape</Sub>
          <P>{`The outward effort was a systematic sweep of the existing charging apps. The designer catalogued what was in the market, what each product treated as its core, and what type of charging app each one was, because “EV charging app” is not one thing. Some were charge point operator apps tied to a single network. Some were aggregators stitching many networks together. Some were roaming or payment layers. Each type carried its own assumptions and its own failure modes.`}</P>
          <P>{`For each, the work went past surface features into experience. What did the journey actually feel like? Where did it delight, and where did it grind? User reviews were mined not for star ratings but for the recurring emotional language underneath them, the specific frustrations people returned to again and again. Journeys were walked and mapped. The good was noted as carefully as the bad, because a case study of competitors is not about mockery, it is about learning what to keep.`}</P>
          <P>{`Out of this came a body of insight, and insight is only useful once it is ordered. Every finding was sorted by priority: which pains were major, load-bearing frustrations that had to be solved first, and which were minor irritations that could wait for a second pass. That prioritisation, deciding what to solve now versus later, is where research stops being a document and starts being a plan.`}</P>
          <Sub>Talking to the actual users</Sub>
          <P>{`The inward effort was more valuable and harder to fake. MyMotor already had users who were EV owners and had added an EV to their in-app Garage. The designer called them.`}</P>
          <P>
            {`Not a survey. Actual conversations. How did they come across MyMotor in the first place? How had their experience with the app been so far? Then, the real subject: how did charging feel for them today? Which apps did they use? What was the one thing those apps were missing, the thing they wished someone would just fix? These are the questions that surface the gap between what a user tolerates and what they actually want, and they only come out in a conversation where a real person is listening. `}
            <A href="/reads/ux-research-methods">Good UX research methods</A>
            {` are not about volume, they are about reaching the underlying problem, and a handful of honest phone calls with real users often does that better than a thousand anonymous responses.`}
          </P>
          <P>{`The insights from these calls were mind-mapped, cross-referenced against the competitive findings, and folded into the same prioritised picture. By the end, the designer was not staring at a blank canvas. There was a clear, ordered view of what mattered most to the people who would actually use this, and why.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <ResearchPriority />
        </Reveal>
      </Wide>

      <Rule />

      {/* 05 - Journey mapping */}
      <Reveal>
        <Prose>
          <ChapterHead n="05" eyebrow="Journey mapping">The big picture before the screens</ChapterHead>
          <P>{`With research in hand, the next move was deliberately not to design a screen. It was to sit down with the product manager and map the journey, first from a broad scope, then through a deeper lens.`}</P>
          <P>{`The broad pass asked how this module fit into MyMotor as a whole. Where did a user enter it? What was indirectly tied to it, the parts of the app that touched charging without being charging? How would the big-picture journey of the entire module read, start to finish, if you zoomed all the way out?`}</P>
          <P>{`The deep pass went the other way, drilling into each sub-module and drawing the flows inside it. Every touchpoint was drawn out: where a user would land, what decisions they faced, what could go right, and where the journey could fork or fail. This is the layer where the shape of the product is actually decided, long before anything is visually designed. Getting the journey right with the product manager first meant every later screen had a place to live and a reason to exist.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <JourneyMap />
        </Reveal>
      </Wide>

      <Rule />

      {/* 06 - Core challenge */}
      <Reveal>
        <Prose>
          <ChapterHead n="06" eyebrow="The core challenge">Cracking charger discovery</ChapterHead>
          <P>{`Every module has a moment that carries disproportionate weight. In EV charging, it is discovery: the map, the pins, the act of finding the right charger. This is where a user spends the most time and the most emotional energy. Everything else in the flow is comparatively mechanical. Discovery is where the anxiety lives, and it was the thing that had to be cracked first.`}</P>
          <P>{`So before sketching a single variation of the map, the designer stopped and asked a more basic question, borrowed from psychology rather than interface design: what is the very first thing a user’s mind needs to know when it looks at this map?`}</P>
          <Pull>{`Strip away the product and put yourself in the driver’s seat. You are low on charge, or planning ahead, and slightly on edge.`}</Pull>
          <P>{`Your brain is not admiring the map. It is running a fast, anxious filter with two questions above all others. First, which charger near me is actually available right now, not occupied, not broken, available. Second, does it charge at a speed my specific vehicle can accept, fast enough to be worth stopping for. Availability and compatible speed. Everything else is secondary to those two.`}</P>
          <P>
            {`That psychological insight, understanding `}
            <A href="/reads/user-wants-vs-user-needs-vs-business-needs">the need beneath the want</A>
            {`, became the design principle for the entire discovery experience. The user was not asking for more map features. They needed to answer two questions in under a few seconds and feel calmer for it. So the sketches and mid-fidelity designs for the map and the location pins were built to answer those two questions instantly, before the user even consciously formed them. The pin itself had to carry availability and speed at a glance, because that is what the mind reaches for first.`}
          </P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <MapDiscovery />
        </Reveal>
      </Wide>
      <Reveal>
        <Prose>
          <Aside label="Why psychology came before pixels">{`It would have been faster to sketch ten pretty map variations and pick one. It would also have been guesswork. Anchoring the design in what the mind checks first meant the map was not decorated, it was engineered around a real cognitive sequence. The pin was designed for the question, not the other way around.`}</Aside>
          <P>{`Only once that was cracked did the work move into designing and prototyping the discovery experience in full: the map, the location pins, search, filter, and the detail view that appears when a user selects a charger’s pin. Two variations were built and presented to stakeholders. One was finalised, and it became the foundation for everything downstream.`}</P>
        </Prose>
      </Reveal>

      <Rule />

      {/* 07 - Lifecycle */}
      <Reveal>
        <Prose>
          <ChapterHead n="07" eyebrow="The lifecycle">Designing the flow, part by part</ChapterHead>
          <P>{`With discovery settled, the flow was built in sequence, each stage picked up only after the previous one was resolved. Designing a lifecycle in order, rather than all at once, keeps each decision honest, because every screen has to hand off cleanly to the one after it.`}</P>
          <Sub>Step one: discovery</Sub>
          <P>{`Already described above, this was the entry point. Find a charger, understand its availability and speed at a glance, search and filter to narrow the field, and open a selected charger’s details to commit. The finalised variation carried the whole module’s tone.`}</P>
          <Sub>Step two: initialising the session</Sub>
          <P>{`Once a user chose a station, the flow moved into setup. Here the user tells the app three things in sequence: which gun, or connector, they have physically plugged into their car, which vehicle they are charging, and how much they want to charge for, whether measured in units or in amount. Each of these is a small decision, and each was designed to be unambiguous, because a mistake here means charging the wrong car, the wrong way, for the wrong amount.`}</P>
          <Sub>Step three: the active session</Sub>
          <P>{`Next came beginning the charge and the live, active session experience. This is the anxious middle, where the user has committed and now waits. It was designed for both the normal path and its edge cases, because charging hardware fails in ways software rarely does. A gun that will not lock, a session that will not start, a connection that drops, a charger that reports a fault mid-session. The normal case is easy to design. The value was in mapping and handling the cases where the real world does not cooperate.`}</P>
          <Sub>Step four: after the session</Sub>
          <P>{`When charging completes, the experience does not just stop. The designer worked through the closing arc: the session summary, the invoice, the email template that lands in the user’s inbox, and the collection of feedback on the session that just happened. This closing moment is where trust is either confirmed or quietly eroded, so it was treated as a first-class part of the flow rather than an afterthought.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <Lifecycle />
        </Reveal>
      </Wide>

      <Rule />

      {/* 08 - Supporting components */}
      <Reveal>
        <Prose>
          <ChapterHead n="08" eyebrow="Supporting components">What makes a feature feel finished</ChapterHead>
          <P>{`Beyond the linear charging flow, the module contained several components that lived as their own destinations inside it. Each was designed as a self-contained piece that still belonged to the whole.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {SUPPORTING.map((c, i) => (
              <div key={c.name} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <span className="font-serif text-[15px] italic text-rouge-soft">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-2 font-serif text-[21px] text-ink">{c.name}</h4>
                <p className="mt-2 text-[14px] leading-relaxed text-ink/60">{c.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Wide>
      <Reveal>
        <Prose>
          <P>{`These are the components that make a feature feel complete rather than minimal. A charging flow without a wallet, a history, and a way to understand the network is technically functional and practically frustrating.`}</P>
        </Prose>
      </Reveal>

      <Rule />

      {/* 09 - Onboarding */}
      <Reveal>
        <Prose>
          <ChapterHead n="09" eyebrow="Onboarding">Introducing the feature</ChapterHead>
          <P>{`A feature this large, dropped into an existing app, cannot simply appear. It has to be introduced.`}</P>
          <P>{`The designer added an opening animation that plays when the feature is launched, giving the module a sense of arrival and identity within MyMotor. For first-time users, a four-slide onboarding journey explained the feature end to end, orienting someone who had never charged through the app before they were dropped into a live map with anxiety already running. The goal was for a first-time user to understand what this was and how it worked before they needed it, not during the stressful moment when they were low on charge and learning the interface for the first time.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex aspect-[3/4] flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-wine-800/40 to-wine-900/30 p-4">
                <span className="font-serif text-[15px] italic text-rouge-soft">{String(i + 1).padStart(2, "0")}</span>
                <div className="space-y-1.5">
                  <span className="block h-1.5 w-3/4 rounded-full bg-white/15" />
                  <span className="block h-1.5 w-1/2 rounded-full bg-white/10" />
                </div>
                <div className="flex gap-1.5">
                  {[0, 1, 2, 3].map((d) => (
                    <span key={d} className={`h-1.5 rounded-full ${d === i ? "w-4 bg-rouge" : "w-1.5 bg-white/20"}`} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center font-sans text-[11px] italic text-ink/40">
            A four-slide journey, so a first-timer understands the feature before they ever need it.
          </p>
        </Reveal>
      </Wide>

      <Rule />

      {/* 10 - Handoff */}
      <Reveal>
        <Prose>
          <ChapterHead n="10" eyebrow="Handoff">Design that survives production</ChapterHead>
          <P>{`Design that never ships is just art. Getting this to production meant a rigorous handoff, and the handoff itself was designed.`}</P>
          <P>{`First came review. The full module was walked through with product, tech, and stakeholders together, and only after that go-ahead did the handoff work begin. Waiting for alignment before annotating everything avoided annotating things that were about to change.`}</P>
          <P>{`Then the designs were prepared for engineering with genuine care. Technical and QA notes were added throughout. Elements were annotated so that the developers, and the tools they use to accelerate their work, could pick up intent without guessing. Crucially, the analytics events that needed to be captured were annotated directly in the design: screen names, button clicks, and the other events the team would later need to understand how the feature performed in the wild. Designing the measurement into the handoff, rather than bolting it on after launch, is what made the post-launch monitoring possible at all.`}</P>
          <P>
            {`Finally, the work was broken into JIRA tickets covering everything designed, with the relevant Figma design link attached to each task and sub-task, so no engineer ever had to hunt for the source of truth. This kind of close, legible `}
            <A href="/reads/product-manager-designer-developer-collaboration">collaboration between the designer, the product manager, and engineers</A>
            {` is usually the difference between a design that ships as intended and one that quietly degrades on the way to production. With the tickets prepared and linked, the designs were handed to the developers.`}
          </P>
        </Prose>
      </Reveal>

      <Rule />

      {/* 11 - Post-launch */}
      <Reveal>
        <Prose>
          <ChapterHead n="11" eyebrow="Post-launch">The work that starts at ship</ChapterHead>
          <P>{`For many teams, launch is the finish line. Here it was the start of a different phase.`}</P>
          <P>{`Because the analytics events had been designed into the feature from the handoff, the funnels and conversion metrics were legible from day one. After the feature went live, the designer monitored them regularly, watching where users flowed smoothly and where they hesitated or dropped. The point of watching was action: identifying, on an ongoing basis, what was breaking in the real experience and solving it one issue at a time, then going further still. A shipped feature is a hypothesis meeting reality, and the reality of charging, with its dependence on physical hardware across many partner networks, was never going to be fully predictable from a prototype.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <Reveal>
          <Metrics />
        </Reveal>
      </Wide>

      <Rule />

      {/* 12 - Impact */}
      <Reveal>
        <Prose>
          <ChapterHead n="12" eyebrow="Impact">The shape of the outcome</ChapterHead>
          <P>{`Because this feature launched inside a live commercial product, the specific numbers stay qualitative here, but the shape of the outcome is clear.`}</P>
          <P>{`MyMotor gained a genuine reason for its highest-priority segment, EV owners, to return frequently, converting an app of infrequent administrative tasks into one with a weekly, habit-forming ritual at its core. The charging experience was built around the two questions a driver’s mind actually asks, availability and compatible speed, which is precisely the anxiety the market’s existing apps had left unresolved. The feature shipped as a coherent module, complete with the wallet, history, network directory, and onboarding that make a feature feel finished rather than minimal. And because measurement was designed in from the start, the team could keep improving it against real behaviour rather than opinion, closing the loop between what was designed and what users actually did.`}</P>
        </Prose>
      </Reveal>

      <Rule />

      {/* 13 - Reflections */}
      <Reveal>
        <Prose>
          <ChapterHead n="13" eyebrow="Reflections">What this project reinforced</ChapterHead>
          <P>{`Several lessons ran through the whole project and are worth naming on their own.`}</P>
        </Prose>
      </Reveal>
      <Wide>
        <div className="grid gap-4 sm:grid-cols-2">
          {LESSONS.map((l, i) => (
            <Reveal key={l.lead} delay={(i % 2) * 80}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <span className="font-serif text-[15px] italic text-rouge-soft">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-2 font-serif text-[19px] leading-snug text-ink">{l.lead}</h4>
                <p className="mt-2 text-[14px] leading-relaxed text-ink/60">{l.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Wide>

      <Rule />

      {/* 14 - Conclusion */}
      <Reveal>
        <Prose>
          <ChapterHead n="14" eyebrow="Conclusion">The reasoning that produced the screens</ChapterHead>
          <P>{`The EV charging module inside MyMotor is, on the surface, a map, a few pins, a payment flow, and a receipt. Underneath, it is the result of refusing to skip the hard questions: whether the feature should exist, who it was really for, what those users’ minds were actually doing when they opened the map, and how the whole thing would be measured and improved once it met reality.`}</P>
          <P>
            {`That is the throughline of the work. Not the screens, but the reasoning that produced them, in service of the `}
            <A href="/reads/human-experience-vs-user-experience">human experience</A>
            {` of a slightly anxious driver trying to answer two simple questions before their battery runs low. A dedicated charging app could out-feature this module any day. What it could not do was make charging feel like a natural part of a life the user already managed in one place. That was the point, and that was the design.`}
          </P>
        </Prose>
      </Reveal>

      {/* Key takeaways */}
      <Wide>
        <Reveal>
          <div className="rounded-3xl border border-rouge/20 bg-rouge/[0.03] p-7 sm:p-9">
            <span className="eyebrow">Key takeaways</span>
            <ul className="mt-6 space-y-5">
              {TAKEAWAYS.map((t, i) => (
                <li key={t.lead} className="flex gap-4">
                  <span className="font-serif text-[15px] italic text-rouge-soft tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-[15px] leading-relaxed text-ink/75">
                    <span className="font-medium text-ink">{t.lead}</span> {t.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Wide>

      {/* closing CTA */}
      <Wide>
        <div className="mt-[6vh] flex flex-col items-center gap-6 border-t border-white/10 pt-[7vh] text-center">
          <h2 className="max-w-2xl font-serif text-[clamp(28px,4.5vw,48px)] font-normal italic leading-[1.1]">
            Like the way I think through a problem?
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-rouge to-wine-500 px-8 py-4 font-sans text-[12px] uppercase tracking-[0.18em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(232,80,111,0.4)]"
            >
              Start a project →
            </Link>
            <Link
              href="/work"
              className="font-sans text-[12px] uppercase tracking-[0.18em] text-ink/60 transition-colors hover:text-rouge-soft"
            >
              ← All work
            </Link>
          </div>
        </div>
      </Wide>
    </article>
  );
}
