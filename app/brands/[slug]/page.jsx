import Link from "next/link";
import { notFound } from "next/navigation";
import { brands, groups, getBrand, projectsFor } from "../../../data/portfolio";
import PageHero from "../../../components/ui/PageHero";
import ProjectCard from "../../../components/work/ProjectCard";

export function generateStaticParams() {
  return brands.filter((b) => projectsFor(b.slug).length).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const b = getBrand(slug);
  return b ? { title: `${b.name} projects | A&G Branding` } : {};
}

export default async function BrandPage({ params }) {
  const { slug } = await params;
  const b = getBrand(slug);
  if (!b) notFound();
  const list = projectsFor(b.slug);
  const parent = b.company ? null : groups.find((g) => g.slug === b.group)?.name;
  return (
    <>
      <PageHero
        kicker={<Link href="/clients" className="hover:text-bone">Clients</Link>}
        title={b.name}
        intro={`${list.length} project${list.length === 1 ? "" : "s"} we have designed, produced and installed for ${b.name}${parent && parent !== b.name ? ` (${parent})` : ""}.`}
      >
        {b.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={b.logo} alt={`${b.name} logo`} className="mt-10 h-16 w-auto brightness-0 invert" />
        ) : null}
      </PageHero>
      <section className="bg-bone py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-3">
          {list.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </section>
    </>
  );
}
