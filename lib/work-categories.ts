// Single source of truth for Work categories. Used by the /work page tabs
// (components/work/WorkGrid.tsx) and to categorize projects in lib/work-projects.ts.
// `slug` is the value each project stores in its `category` field; keep them in sync.
export type WorkCategory = { slug: string; title: string; description: string };

export const WORK_CATEGORIES: WorkCategory[] = [
  { slug: "case-studies", title: "Case Studies", description: "End-to-end deep dives, from the problem to the outcome." },
  { slug: "ui-ux-design", title: "UI UX Design", description: "Interfaces and experiences, from first pixel to shipped screen." },
  { slug: "ux-audits", title: "UX Audits", description: "Heuristic reviews that surface friction and the fixes." },
  { slug: "branding", title: "Branding & Identity", description: "Visual identity and brand systems." },
  { slug: "design-systems", title: "Design Systems", description: "Component libraries, tokens, and documentation." },
  { slug: "concepts", title: "Concepts & Explorations", description: "Self-initiated redesigns and experiments." },
];
