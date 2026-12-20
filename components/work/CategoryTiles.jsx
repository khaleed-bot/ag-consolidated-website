import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, projectsInCategory } from "../../data/portfolio";

// The six ways to browse the work: vehicle branding, signage, wall branding ...
export default function CategoryTiles({ dark = true }) {
  return (
    <ul className={`grid gap-px sm:grid-cols-2 lg:grid-cols-3 ${dark ? "bg-bone/10" : "bg-ink/10"}`}>
      {categories.map((category, index) => {
        const count = projectsInCategory(category.slug).length;
        return (
          <li key={category.slug} className={dark ? "bg-forest-deep" : "bg-bone"}>
            <Link
              href={`/work/${category.slug}`}
              className={`group flex h-full flex-col justify-between gap-10 p-8 transition sm:p-10 ${dark ? "hover:bg-forest" : "hover:bg-bone-warm"}`}
            >
              <div className="flex items-start justify-between">
                <span className={`text-sm tabular-nums ${dark ? "text-bone/40" : "text-ink/40"}`}>0{index + 1}</span>
                <ArrowUpRight className="h-5 w-5 text-lime transition duration-500 group-hover:rotate-45" />
              </div>
              <div>
                <h3 className="display text-[clamp(1.9rem,3vw,2.6rem)]">{category.title}</h3>
                <p className={`mt-3 ${dark ? "text-bone/55" : "text-ink/55"}`}>{category.short}</p>
                <p className="label mt-6 text-lime-olive">
                  {count} {count === 1 ? "project" : "projects"}
                </p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
