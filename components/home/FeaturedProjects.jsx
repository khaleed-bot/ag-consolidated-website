import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects } from "../../data/portfolio";
import ProjectCard from "../work/ProjectCard";
import Reveal from "../ui/Reveal";
import SectionKicker from "../ui/SectionKicker";

export default function FeaturedProjects() {
  const list = featuredProjects().slice(0, 6);
  return (
    <section id="work" className="bg-forest-deep py-24 text-bone sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <SectionKicker index="02" className="text-lime">Selected Work</SectionKicker>
            <h2 className="display mt-6 max-w-[16ch] text-[clamp(2.6rem,6vw,5.8rem)]">
              Built for the brands <span className="accent text-lime">people notice.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/work" className="group inline-flex items-center gap-3 rounded-full border border-bone/30 px-7 py-4 text-sm font-semibold transition hover:border-lime hover:bg-lime hover:text-forest-deep">
              View all projects <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-20 grid gap-6 md:grid-cols-12">
          {list.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 0.12} className={index % 4 === 0 || index % 4 === 3 ? "md:col-span-7" : "md:col-span-5"}>
              <ProjectCard project={project} tall />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
