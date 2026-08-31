import { WORK_CATEGORIES } from "@/lib/work-categories";

// A single project's tile data. Each project ALSO needs its own custom page at
// app/(site)/work/<slug>/page.tsx, where the real UI/experience lives.
export type WorkProject = {
  slug: string; // page lives at /work/<slug>
  title: string;
  category: string; // must match a slug in WORK_CATEGORIES
  summary: string; // one or two lines shown on the tile
  year?: string;
  role?: string;
  cover?: string; // image in /public (e.g. "/work/acme.jpg") or a remote url; falls back to a gradient
};

// ── The one place to register a project so its tile appears on /work. ──
// To add a project: 1) add an entry here, 2) create app/(site)/work/<slug>/page.tsx
// (duplicate the sample-project folder as a starting point).
export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: "mymotor-ev-charging",
    title: "Designing EV Charging Inside MyMotor",
    category: "case-studies",
    summary:
      "Turning a business bet into a shipped feature: how EV charging was pressure-tested, researched, designed, and shipped inside a B2C vehicle super-app.",
    year: "2025",
    role: "Experience & Product Design",
  },
  {
    slug: "manoratham",
    title: "Manoratham Villa Stay",
    category: "ui-ux-design",
    summary:
      "A serene website for a homely villa stay in the mountains of Dharamshala: minimal, earthy, and emotion-led, translating cosy Himalayan calm into a discovery-to-booking experience.",
    year: "2025",
    role: "UI & Website Design",
  },
  {
    slug: "atuva",
    title: "Atuva Brand Identity",
    category: "branding",
    summary:
      "A full brand identity for a freeze-dried fruit and veg crisp brand: strategy, a plum-and-fruit colour system, an optically-tuned wordmark, and packs die-cut into the produce inside them.",
    year: "2026",
    role: "Brand Identity & Packaging",
  },
];

const CATEGORY_SLUGS = new Set(WORK_CATEGORIES.map((c) => c.slug));

/** Dev safeguard: projects whose category no longer matches a real category. */
export const getOrphanProjects = (): WorkProject[] =>
  WORK_PROJECTS.filter((p) => !CATEGORY_SLUGS.has(p.category));

export const getProjectSlugs = (): string[] => WORK_PROJECTS.map((p) => p.slug);
