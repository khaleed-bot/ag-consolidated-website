import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { capabilities } from "../../data/services";
import Reveal from "../ui/Reveal";
import SectionKicker from "../ui/SectionKicker";

export default function Services() {
  return (
    <section id="capabilities" className="bg-bone py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <SectionKicker index="04">Capabilities</SectionKicker>
            <h2 className="display mt-6 max-w-[15ch] text-[clamp(2.6rem,6vw,5.8rem)] text-ink">
              Creative direction with <span className="accent text-lime-olive">production muscle.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-lg leading-relaxed text-ink/60">
              Everything needed to turn brand ambition into physical, visible, high-finish experiences — under one roof.
            </p>
            <Link href="/services" className="group mt-6 inline-flex items-center gap-3 font-semibold text-forest transition hover:text-lime-olive">
              Explore our services <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 border-t border-ink/15">
          {capabilities.map(({ icon: Icon, title, text, items }, i) => (
            <Reveal key={title} delay={0.04 * i}>
              <article className="group grid gap-6 border-b border-ink/15 py-10 transition-colors duration-500 hover:bg-forest hover:text-bone md:grid-cols-[5rem_1.1fr_1fr_auto] md:items-center md:px-6">
                <span className="label tabular-nums text-ink/40 transition group-hover:text-lime">0{i + 1}</span>
                <h3 className="display text-3xl sm:text-[2.6rem]">{title}</h3>
                <div>
                  <p className="leading-relaxed text-ink/60 transition group-hover:text-bone/70">{text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li key={item} className="rounded-full border border-ink/15 px-3 py-1 text-xs font-medium text-ink/60 transition group-hover:border-bone/25 group-hover:text-bone/80">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="hidden h-14 w-14 items-center justify-center rounded-full border border-ink/15 transition duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-forest-deep md:flex">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
