import Link from "next/link";
import { notFound } from "next/navigation";
import { brands, categories, getCategory, projectsIn, scales } from "../../../data/portfolio";
import PageHero from "../../../components/ui/PageHero";
import WorkBrowser from "../../../components/work/WorkBrowser";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const c = getCategory(category);
  return c ? { title: `${c.title} | A&G Branding`, description: c.blurb } : {};
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();
  const list = projectsIn(c.slug);
  return (
    <>
      <PageHero kicker={<Link href="/work" className="hover:text-bone">Portfolio</Link>} title={c.title} intro={c.blurb}>
        <nav aria-label="Other categories" className="mt-12 flex flex-wrap gap-2">
          {categories.map((o) => (
            <Link
              key={o.slug}
              href={`/work/${o.slug}`}
              aria-current={o.slug === c.slug ? "page" : undefined}
              className={`rounded-full border px-4 py-2 text-sm transition ${o.slug === c.slug ? "border-lime bg-lime text-forest-deep" : "border-bone/20 text-bone/70 hover:border-bone hover:text-bone"}`}
            >
              {o.title}
            </Link>
          ))}
        </nav>
      </PageHero>
      <section className="bg-bone py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          {list.length ? (
            <WorkBrowser projects={list} categories={categories} brands={brands} scales={scales} lockCategory={c.slug} />
          ) : (
            <p className="text-lg text-ink/60">Projects for this category are being photographed and will appear here soon.</p>
          )}
        </div>
      </section>
    </>
  );
}
