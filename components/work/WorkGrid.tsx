"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { WORK_CATEGORIES } from "@/lib/work-categories";
import { WORK_PROJECTS, type WorkProject } from "@/lib/work-projects";
import ChargingMapVisual from "@/components/work/mymotor/ChargingMapVisual";
import HeroMock from "@/components/work/manoratham/HeroMock";
import AtuvaCover from "@/components/work/atuva/AtuvaCover";

// Gradient fallbacks for tiles without a cover image (indexed by position).
const COVERS = [
  "linear-gradient(135deg, #5b1a30, #2a0a16)",
  "linear-gradient(135deg, #7a2440, #3d0f20)",
  "radial-gradient(120% 120% at 20% 10%, #9b2d4f, #2a0a16 60%)",
  "linear-gradient(135deg, #3d0f20, #1a0710)",
  "radial-gradient(120% 120% at 80% 0%, #7a2440, #2a0a16 55%)",
  "linear-gradient(135deg, #5b1a30, #3d0f20)",
];

// Live visual covers for specific projects (used when a project has no real
// cover image yet; a real `cover` in the registry always wins).
const COVER_VISUAL: Record<string, React.ReactNode> = {
  "mymotor-ev-charging": (
    <ChargingMapVisual className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" />
  ),
  manoratham: <HeroMock />,
  atuva: <AtuvaCover />,
};

const ALL = "all";
const TABS = [{ slug: ALL, title: "All Work" }, ...WORK_CATEGORIES.map((c) => ({ slug: c.slug, title: c.title }))];
const titleForCategory = (slug: string) => WORK_CATEGORIES.find((c) => c.slug === slug)?.title ?? "";

export default function WorkGrid() {
  const [active, setActive] = useState<string>(ALL);
  const shown = active === ALL ? WORK_PROJECTS : WORK_PROJECTS.filter((p) => p.category === active);

  return (
    <div>
      {/* category tabs */}
      <div role="tablist" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2.5">
        {TABS.map((t) => {
          const selected = active === t.slug;
          return (
            <button
              key={t.slug}
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(t.slug)}
              className={`rounded-full border px-4 py-2 font-sans text-[12px] uppercase tracking-[0.14em] transition-all duration-300 ${
                selected
                  ? "border-rouge bg-rouge/10 text-white shadow-[0_0_24px_rgba(232,80,111,0.25)]"
                  : "border-white/12 text-ink/55 hover:border-rouge/40 hover:text-ink"
              }`}
            >
              {t.title}
            </button>
          );
        })}
      </div>

      {/* tiles */}
      {shown.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-12 text-center">
          <p className="font-serif text-[22px] italic text-ink/70">Coming soon.</p>
          <p className="mt-3 font-sans text-[13px] uppercase tracking-[0.18em] text-ink/40">
            New {titleForCategory(active).toLowerCase()} are on the way.
          </p>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <ProjectTile key={p.slug} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

function ProjectTile({ project: p, index }: { project: WorkProject; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/work/${p.slug}`}
        className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-rouge/40"
      >
        <div className="relative aspect-[3/2] w-full overflow-hidden" style={{ background: COVERS[index % COVERS.length] }}>
          {p.cover ? (
            <Image
              src={p.cover}
              alt={p.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            COVER_VISUAL[p.slug] ?? null
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-900/50 to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-black/25 px-3 py-1 font-sans text-[10px] uppercase tracking-[0.16em] text-ink/80 backdrop-blur-sm">
            {titleForCategory(p.category)}
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <h2 className="font-serif text-[24px] font-normal leading-tight text-ink">{p.title}</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-ink/60">{p.summary}</p>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-ink/40">
              {[p.role, p.year].filter(Boolean).join(" · ")}
            </span>
            <span className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.18em] text-ink/50 transition-colors group-hover:text-rouge-soft">
              View
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
