import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getBrand, getCategory, getProject, getScale, projects, projectsFor, projectsIn } from "../../../data/portfolio";
import Cover from "../../../components/work/Cover";
import Gallery from "../../../components/work/Gallery";
import ProjectCard from "../../../components/work/ProjectCard";
import VideoReel from "../../../components/work/VideoReel";
import RequestSimilar from "../../../components/work/RequestSimilar";
import Reveal from "../../../components/ui/Reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: `${p.title} | A&G Branding`, description: p.summary } : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const brand = getBrand(p.brand);
  const category = getCategory(p.category);
  const scale = getScale(p.scale);
  const more = [...projectsFor(p.brand), ...projectsIn(p.category)]
    .filter((x, i, arr) => x.slug !== p.slug && arr.findIndex((y) => y.slug === x.slug) === i)
    .slice(0, 3);

  const facts = [
    ["Brand", brand ? <Link key="b" href={`/brands/${brand.slug}`} className="hover:text-lime">{brand.name}</Link> : "—"],
    ["Category", category ? <Link key="c" href={`/work/${category.slug}`} className="hover:text-lime">{category.title}</Link> : "—"],
    ["Project size", scale?.title ?? "—"],
    ...(p.location ? [["Location", p.location]] : []),
    ...(p.year ? [["Year", p.year]] : []),
  ];

  return (
    <>
      <section className="relative h-[78svh] min-h-[32rem] overflow-hidden bg-forest-deep text-bone">
        <Cover project={p} sizes="lg" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/30 to-forest-deep/40" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-[1440px] px-5 pb-12 sm:px-10 sm:pb-16">
            <Link href={category ? `/work/${category.slug}` : "/work"} className="label inline-flex items-center gap-3 text-lime hover:text-bone">
              <ArrowLeft className="h-4 w-4" /> {category?.title ?? "Work"}
            </Link>
            <h1 className="display mt-6 max-w-[18ch] text-[clamp(2.6rem,7vw,7rem)]">{p.title}</h1>
          </div>
        </div>
      </section>

      <section className="bg-bone py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <dl className="divide-y divide-ink/12 border-y border-ink/12">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-5">
                  <dt className="label text-ink/45">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="display text-[clamp(1.6rem,2.8vw,2.6rem)] text-ink">{p.summary}</p>
            {p.body ? <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/65">{p.body}</p> : null}
            <div className="mt-10 flex flex-wrap gap-3">
              <RequestSimilar project={p} variant="pill" />
              <Link href="/#quote" className="group inline-flex items-center gap-3 rounded-full border border-ink/20 px-7 py-4 text-sm font-semibold text-ink transition hover:border-forest hover:text-forest">
                Use the quote form <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-20 max-w-[1440px] px-5 sm:px-10">
          {p.images.length || p.videos?.length ? (
            <>
              {p.images.length ? <Gallery images={p.images} title={p.title} /> : null}
              <VideoReel videos={p.videos} title={p.title} />
            </>
          ) : (
            <div className="border border-dashed border-ink/20 p-10 text-center">
              <p className="label text-lime-olive">Gallery</p>
              <p className="mt-4 text-lg text-ink/60">Professional photography of this project is being prepared.</p>
            </div>
          )}
        </div>
      </section>

      {more.length ? (
        <section className="bg-forest-deep py-20 text-bone sm:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
            <p className="label text-lime">More work</p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((m) => <ProjectCard key={m.slug} project={m} />)}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
