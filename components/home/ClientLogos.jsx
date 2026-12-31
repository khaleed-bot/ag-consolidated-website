import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getBrand, homeBrands } from "../../data/portfolio";
import LogoStrip from "../work/LogoStrip";
import Reveal from "../ui/Reveal";
import SectionKicker from "../ui/SectionKicker";

export default function ClientLogos() {
  return (
    <section id="clients" className="bg-bone py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <SectionKicker index="03">Clients</SectionKicker>
            <h2 className="display mt-6 max-w-[16ch] text-[clamp(2.4rem,5vw,4.8rem)] text-ink">
              Trusted by brands <span className="accent text-lime-olive">Nigeria knows.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/clients" className="group inline-flex items-center gap-3 rounded-full border border-ink/20 px-7 py-4 text-sm font-semibold transition hover:border-forest hover:bg-forest hover:text-bone">
              All clients <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </Link>
          </Reveal>
        </div>
      </div>
      <Reveal y={0}>
        <LogoStrip brands={homeBrands.map(getBrand).filter(Boolean)} />
      </Reveal>
    </section>
  );
}
