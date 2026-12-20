import { trustPoints } from "../../data/services";
import Credentials from "./Credentials";
import Reveal from "./Reveal";

export default function TrustStrip() {
  return (
    <section aria-labelledby="trust-heading" className="border-b border-ink/10 bg-bone-warm py-14 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <h2 id="trust-heading" className="display text-3xl text-ink sm:text-4xl">
          Why brands <span className="accent text-lime-olive">trust us.</span>
        </h2>
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.06} className="border-t border-ink/15 pt-6">
              <Icon className="h-6 w-6 text-lime-olive" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{text}</p>
            </Reveal>
          ))}
        </ul>
        <Credentials />
      </div>
    </section>
  );
}
