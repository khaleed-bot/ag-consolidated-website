import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brands, categories, projects, projectsIn, scales } from "../../data/portfolio";
import PageHero from "../../components/ui/PageHero";
import WorkBrowser from "../../components/work/WorkBrowser";

export const metadata = {
  title: "Our Work | A&G Branding",
  description: "Vehicle branding, signage, wall branding, events, interiors and print by A&G Branding, browsable by category, brand and project size.",
};

// Stretches the last tile so an odd-sized grid doesn't end in an empty gap.
function lastTileSpan(i, n) {
  if (i !== n - 1) return "";
  const sm = n % 2 === 1 ? "sm:col-span-2" : "";
  const lg = n % 3 === 1 ? "lg:col-span-3" : sm ? "lg:col-span-1" : "";
  return `${sm} ${lg}`;
}

export default function WorkPage() {
  return (
    <>
      <PageHero
        kicker="Portfolio"
        title="Work that"
        accent="gets noticed."
        intro="Browse every job by what we built, the brand we built it for, or the size of the project."
      >
        <div className="mt-14 grid gap-px overflow-hidden bg-bone/10 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Link key={c.slug} href={`/work/${c.slug}`} className={`group flex items-start justify-between gap-6 bg-forest-deep p-6 transition-colors hover:bg-forest sm:p-8 ${lastTileSpan(i, categories.length)}`}>
              <div>
                <span className="label tabular-nums text-lime/70">0{i + 1}</span>
                <h2 className="display mt-4 text-2xl sm:text-3xl">{c.title}</h2>
                <p className="mt-2 text-sm text-bone/55">{c.short}</p>
                <p className="label mt-5 text-bone/40">{projectsIn(c.slug).length} projects</p>
              </div>
              <ArrowUpRight className="h-6 w-6 shrink-0 text-bone/40 transition group-hover:rotate-45 group-hover:text-lime" />
            </Link>
          ))}
        </div>
      </PageHero>
      <section className="bg-bone py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <WorkBrowser projects={projects} categories={categories} brands={brands} scales={scales} />
        </div>
      </section>
    </>
  );
}
