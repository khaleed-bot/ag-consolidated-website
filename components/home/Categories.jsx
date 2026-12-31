import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, projectsIn } from "../../data/portfolio";
import Reveal from "../ui/Reveal";

// Stretches the last tile so an odd-sized grid doesn't end in an empty gap.
function lastTileSpan(i, n) {
  if (i !== n - 1) return "";
  const sm = n % 2 === 1 ? "sm:col-span-2" : "";
  const lg = n % 3 === 1 ? "lg:col-span-3" : sm ? "lg:col-span-1" : "";
  return `${sm} ${lg}`;
}

export default function Categories() {
  return (
    <section aria-label="Browse work by category" className="bg-forest-deep pb-24 text-bone sm:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <Reveal>
          <p className="label text-lime">Browse by category</p>
        </Reveal>
        <div className="mt-8 grid gap-px overflow-hidden border border-bone/10 bg-bone/10 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.05} className={lastTileSpan(i, categories.length)}>
              <Link href={`/work/${c.slug}`} className="group flex h-full items-start justify-between gap-6 bg-forest-deep p-8 transition-colors duration-500 hover:bg-forest">
                <div>
                  <span className="accent text-4xl text-lime/80">{i + 1}</span>
                  <h3 className="display mt-6 text-3xl">{c.title}</h3>
                  <p className="mt-3 text-sm text-bone/55">{c.short}</p>
                </div>
                <div className="flex flex-col items-end justify-between self-stretch">
                  <ArrowUpRight className="h-6 w-6 text-bone/35 transition group-hover:rotate-45 group-hover:text-lime" />
                  <span className="label text-bone/35">{projectsIn(c.slug).length} jobs</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
