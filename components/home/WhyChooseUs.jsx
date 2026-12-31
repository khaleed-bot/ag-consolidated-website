import Image from "next/image";
import { reasons } from "../../data/services";
import Reveal from "../ui/Reveal";
import SectionKicker from "../ui/SectionKicker";

export default function WhyChooseUs() {
  return (
    <section id="about" className="bg-bone py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-10 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal className="grain relative flex min-h-[34rem] flex-col justify-between overflow-hidden bg-forest-deep p-8 text-bone sm:p-12">
          <div className="absolute -bottom-32 -right-32 h-[30rem] w-[30rem] rounded-full border border-lime/20" aria-hidden="true" />
          <div className="absolute -bottom-16 -right-16 h-[22rem] w-[22rem] rounded-full border border-lime/10" aria-hidden="true" />
          <Image src="/logo/mark.png" alt="A&G Branding mark" width={512} height={512} className="relative h-28 w-28" />
          <div className="relative">
            <p className="label text-lime">Why A&amp;G</p>
            <h2 className="display mt-6 text-[clamp(2.6rem,5vw,4.8rem)]">
              Seen clearly. <span className="accent text-lime">Built carefully.</span>
            </h2>
            <p className="mt-6 max-w-md text-bone/60">Suite 10, Noble Plaza, Area 10, Garki, Abuja — delivering across Nigeria.</p>
          </div>
        </Reveal>

        <div className="flex flex-col justify-center">
          <Reveal>
            <SectionKicker index="06">About</SectionKicker>
            <p className="display mt-8 text-[1.375rem] !leading-[1.4] !tracking-[-0.01em] [text-wrap:pretty] text-ink sm:text-[clamp(1.6rem,2.6vw,2.4rem)] sm:!leading-[1.25] sm:!tracking-[-0.02em]">
              Brands choose A&amp;G when the work has to look premium, survive real-world conditions, and arrive on time.
              {" "}Strategy, craft and field execution sit in the same room.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-x-10 sm:grid-cols-2">
            {reasons.map((reason, i) => (
              <Reveal key={reason.title} delay={i * 0.08} className="border-t border-ink/15 py-8">
                <p className="label tabular-nums text-lime-olive">0{i + 1}</p>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{reason.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/60">{reason.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
