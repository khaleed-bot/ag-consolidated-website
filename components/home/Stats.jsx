import { stats } from "../../data/stats";
import Reveal from "../ui/Reveal";
import SectionKicker from "../ui/SectionKicker";

export default function Stats() {
  return (
    <section id="studio" className="bg-bone py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionKicker index="01">The Studio</SectionKicker>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="display text-[clamp(2rem,4.2vw,3.9rem)] text-ink">
              For more than a decade, we have turned brand guidelines into things people{" "}
              <span className="accent text-lime-olive">see, touch and remember</span> — on roads, in stores and on stage.
            </p>
          </Reveal>
        </div>
        <div className="mt-20 grid grid-cols-2 border-t border-ink/12 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="border-b border-ink/12 py-10 pr-6 odd:border-r lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              <p className="display text-[clamp(3rem,6vw,5.5rem)] text-forest">{stat.value}</p>
              <p className="label mt-4 max-w-[16ch] leading-relaxed text-ink/55">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
