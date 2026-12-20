import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "../../data/services";
import CompanyProfileButton from "../../components/ui/CompanyProfileButton";
import PageHero from "../../components/ui/PageHero";
import TrustStrip from "../../components/ui/TrustStrip";

const title = "Branding, Signage & Printing Services in Abuja, Nigeria | A&G Branding";
const description =
  "Vehicle branding, signage, wall branding, event branding and large-format printing in Abuja, Nigeria, by A&G Consolidated Graphics.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, images: ["/logo/mark.png"], type: "website" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="What we make"
        accent="in Abuja."
        intro="Pick a service to see what's included and the work we've done, then ask for a quote on WhatsApp."
      >
        <div className="mt-14 grid gap-px overflow-hidden bg-bone/10">
          {services.map(({ slug, icon: Icon, title: name, short }) => (
            <Link key={slug} href={`/services/${slug}`} className="group flex items-center gap-6 bg-forest-deep py-8 transition-colors hover:bg-forest sm:gap-10 sm:px-6">
              <Icon className="h-7 w-7 shrink-0 text-lime" strokeWidth={1.5} aria-hidden="true" />
              <div className="flex-1">
                <h2 className="display text-2xl sm:text-4xl">{name}</h2>
                <p className="mt-2 text-bone/55">{short}</p>
              </div>
              <ArrowUpRight className="h-6 w-6 shrink-0 text-bone/40 transition group-hover:rotate-45 group-hover:text-lime" />
            </Link>
          ))}
        </div>
        <CompanyProfileButton className="mt-10" />
      </PageHero>
      <TrustStrip />
    </>
  );
}
