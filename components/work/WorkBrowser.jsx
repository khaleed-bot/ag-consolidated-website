"use client";

import { useMemo, useState } from "react";
import Reveal from "../ui/Reveal";
import ProjectCard from "./ProjectCard";

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
        active ? "border-forest bg-forest text-bone" : "border-ink/15 text-ink/70 hover:border-forest hover:text-forest"
      }`}
    >
      {children}
    </button>
  );
}

export default function WorkBrowser({ projects, categories, brands, scales, lockCategory = null }) {
  const [category, setCategory] = useState(lockCategory ?? "all");
  const [brand, setBrand] = useState("all");
  const [scale, setScale] = useState("all");

  const usedBrands = useMemo(() => brands.filter((b) => projects.some((p) => p.brand === b.slug || p.alsoBrands?.includes(b.slug))), [brands, projects]);

  const shown = projects.filter(
    (p) => (category === "all" || p.category === category) && (brand === "all" || p.brand === brand || p.alsoBrands?.includes(brand)) && (scale === "all" || p.scale === scale),
  );

  return (
    <div>
      <div className="space-y-5 border-b border-ink/12 pb-10">
        {!lockCategory ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="label mr-3 w-20 text-ink/45">Category</span>
            <Chip active={category === "all"} onClick={() => setCategory("all")}>All</Chip>
            {categories.map((c) => (
              <Chip key={c.slug} active={category === c.slug} onClick={() => setCategory(c.slug)}>{c.title}</Chip>
            ))}
          </div>
        ) : null}
        <div className="flex flex-wrap items-center gap-2">
          <span className="label mr-3 w-20 text-ink/45">Brand</span>
          <Chip active={brand === "all"} onClick={() => setBrand("all")}>All brands</Chip>
          {usedBrands.map((b) => (
            <Chip key={b.slug} active={brand === b.slug} onClick={() => setBrand(b.slug)}>{b.name}</Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="label mr-3 w-20 text-ink/45">Size</span>
          <Chip active={scale === "all"} onClick={() => setScale("all")}>Any size</Chip>
          {scales.map((s) => (
            <Chip key={s.slug} active={scale === s.slug} onClick={() => setScale(s.slug)}>{s.title}</Chip>
          ))}
        </div>
      </div>

      <p className="label mt-8 text-ink/45" aria-live="polite">{shown.length} project{shown.length === 1 ? "" : "s"}</p>
      {shown.length ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.08}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="mt-10 text-lg text-ink/55">No projects match those filters yet.</p>
      )}
    </div>
  );
}
