import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getBrand, getCategory, getScale } from "../../data/portfolio";
import Cover from "./Cover";
import Reveal from "../ui/Reveal";
import RequestSimilar from "./RequestSimilar";

export default function ProjectCard({ project, tall = false }) {
  const brand = getBrand(project.brand);
  const category = getCategory(project.category);
  const scale = getScale(project.scale);
  return (
    <div>
      <Link href={`/projects/${project.slug}`} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-lime">
        <div className={`relative overflow-hidden bg-forest ${tall ? "aspect-[4/5] md:aspect-auto md:h-[34rem]" : "aspect-[4/3]"}`}>
          <div className="absolute inset-0 transition duration-[1.2s] ease-out group-hover:scale-105 group-active:scale-105">
            <Reveal y={0} scale={1.1} className="h-full w-full">
              <Cover project={project} />
            </Reveal>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
          {scale ? (
            <span className="label absolute bottom-[calc(100%-3.5rem)] left-6 hidden rounded-full border border-white/25 px-3 py-1.5 text-[0.6rem] text-white/80 backdrop-blur group-hover:inline-block">
              {scale.title}
            </span>
          ) : null}
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
            <p className="label text-lime">{brand?.name} · {category?.title}</p>
            <div className="mt-3 flex items-end justify-between gap-6">
              <h3 className={`display ${tall ? "text-3xl sm:text-[2.6rem]" : "text-2xl sm:text-3xl"}`}>{project.title}</h3>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 transition duration-500 group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-forest-deep">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>
          </div>
        </div>
      </Link>
      <RequestSimilar project={project} />
    </div>
  );
}
