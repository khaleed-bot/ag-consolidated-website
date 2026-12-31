import { ArrowDown, ArrowUpRight } from "lucide-react";
import Marquee from "../ui/Marquee";
import WordReveal from "../ui/WordReveal";
import { hero } from "../../data/site";
import HeroVideo from "./HeroVideo";
import HeroSlideshow from "./HeroSlideshow";

const strip = ["Vehicle Branding", "Signage & Fabrication", "Event Production", "Large Format Print", "Retail Rollouts", "Corporate Souvenirs"];

export default function Hero() {
  return (
    <section id="home" className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-forest-deep text-bone">
      {hero.video ? (
        <HeroVideo src={hero.video} poster={hero.poster ?? undefined} />
      ) : hero.slides?.length ? (
        <HeroSlideshow slides={hero.slides} interval={hero.interval} />
      ) : hero.poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={hero.poster} alt={hero.posterAlt ?? ""} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[65%_center]" />
      ) : null}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(183,224,26,0.16),transparent_55%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,20,13,0.94)_0%,rgba(6,20,13,0.7)_45%,rgba(6,20,13,0.35)_100%)]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-forest-deep to-transparent" aria-hidden="true" />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-14 pt-36 sm:px-10 lg:pb-20">
        <p className="label mb-8 flex items-center gap-4 text-lime">
          <span className="h-px w-10 bg-lime" aria-hidden="true" />
          Print · Brand · Experience — Abuja, Nigeria
        </p>
        <h1 className="display max-w-[14ch] text-[clamp(3rem,9vw,9.5rem)]">
          <WordReveal text="We don't just make things. We make an" accent="impact." />
        </h1>
        <div className="mt-12 grid animate-rise gap-10 border-t border-bone/15 pt-8 [animation-delay:0.7s] lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-bone/72">
            Transforming brands, creating impressions. A&amp;G designs, produces and installs the signage, fleets,
            events and print that put Nigeria&apos;s leading brands in front of people.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-lime px-8 py-4 text-sm font-semibold text-forest-deep transition hover:bg-bone"
            >
              View our work
              <ArrowDown className="h-4 w-4 transition group-hover:translate-y-0.5" />
            </a>
            <a
              href="#quote"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-bone/40 px-8 py-4 text-sm font-semibold transition hover:border-bone hover:bg-bone hover:text-forest-deep"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>

      <Marquee
        items={strip}
        className="relative border-t border-bone/10 bg-forest-deep/80 py-5 text-sm font-medium uppercase tracking-[0.22em] text-bone/70 backdrop-blur"
      />
    </section>
  );
}
