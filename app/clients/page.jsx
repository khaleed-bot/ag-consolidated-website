import Link from "next/link";
import { brands, groups, brandsIn, getBrand, projectsFor } from "../../data/portfolio";
import PageHero from "../../components/ui/PageHero";
import LogoWall from "../../components/work/LogoWall";

export const metadata = {
  title: "Clients | A&G Branding",
  description: "The brands A&G Branding has designed, produced and installed for across Nigeria, grouped by company and category.",
};

function GroupHeader({ group }) {
  const company = getBrand(group.brand);
  const jobs = projectsFor(group.brand).length;
  const logo = company?.logo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={company.logo} alt={group.name} className="h-12 w-auto max-w-[220px] object-contain sm:h-14" />
  ) : null;
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-ink/12 pb-5">
      <div className="flex items-center gap-5">
        {logo}
        <h2 className={logo ? "sr-only" : "display text-[clamp(1.6rem,3vw,2.6rem)] text-ink"}>{group.name}</h2>
      </div>
      {jobs ? (
        <Link href={`/brands/${group.brand}`} className="label text-xs text-ink/50 transition hover:text-forest">
          {jobs} {group.name} job{jobs > 1 ? "s" : ""} →
        </Link>
      ) : null}
    </div>
  );
}

export default function ClientsPage() {
  const others = brands.filter((b) => !b.group && !b.company);
  return (
    <>
      <PageHero kicker="Clients" title="Brands that" accent="trust us." intro="From Nigeria's biggest FMCG groups to growing local names, grouped by company and category. Select a brand to see the work we have done for it." />
      <section className="bg-bone py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] space-y-20 px-5 sm:px-10">
          {groups.map((g) => {
            const members = brandsIn(g.slug).filter((b) => !b.company);
            return (
              <div key={g.slug} id={g.slug} className="scroll-mt-32">
                <GroupHeader group={g} />
                <LogoWall brands={members} />
              </div>
            );
          })}
          {others.length ? (
            <div id="more">
              <div className="mb-6 border-b border-ink/12 pb-5">
                <h2 className="display text-[clamp(1.6rem,3vw,2.6rem)] text-ink">More brands</h2>
              </div>
              <LogoWall brands={others} />
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
