import { brands } from "../../data/portfolio";
import PageHero from "../../components/ui/PageHero";
import LogoWall from "../../components/work/LogoWall";

export const metadata = {
  title: "Clients | A&G Branding",
  description: "The brands A&G Branding has designed, produced and installed for across Nigeria.",
};

export default function ClientsPage() {
  return (
    <>
      <PageHero kicker="Clients" title="Brands that" accent="trust us." intro="From national FMCG leaders to growing local names. Select a brand to see the work we have done for it." />
      <section className="bg-bone py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <LogoWall brands={brands} />
        </div>
      </section>
    </>
  );
}
