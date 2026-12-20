import { process } from "../../data/services";
import Reveal from "../ui/Reveal";
import SectionKicker from "../ui/SectionKicker";

export default function Process() {
  return (
    <section id="process" className="grain relative overflow-hidden bg-forest py-24 text-bone sm:py-32">
      <div className="absolute -left-40 top-1/3 h-[36rem] w-[36rem] rounded-full bg-lime/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10">
        <Reveal>
          <SectionKicker index="05" className="text-lime">Process</SectionKicker>
          <h2 className="display mt-6 max-w-[16ch] text-[clamp(2.6rem,6vw,5.8rem)]">
            From brief to <span className="accent text-lime">flawless delivery.</span>
          </h2>
        </Reveal>

        <ol className="mt-20 grid gap-px overflow-hidden bg-bone/10 sm:grid-cols-2 lg:grid-cols-5">
          {process.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 0.08} className="group relative bg-forest p-8 transition-colors duration-500 hover:bg-forest-mid">
              <span className="accent text-6xl text-lime/80">{index + 1}</span>
              <h3 className="display mt-10 text-3xl">{step.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-bone/60">{step.text}</p>
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-lime transition-transform duration-700 group-hover:scale-x-100" aria-hidden="true" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
