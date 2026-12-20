import Reveal from "./Reveal";

export default function PageHero({ kicker, title, accent, intro, children }) {
  return (
    <section className="grain relative overflow-hidden bg-forest-deep pb-16 pt-40 text-bone sm:pb-20 sm:pt-48">
      <div className="absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-lime/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10">
        <Reveal>
          {kicker ? (
            <p className="label flex items-center gap-4 text-lime">
              <span className="h-px w-10 bg-lime" aria-hidden="true" />
              {kicker}
            </p>
          ) : null}
          <h1 className="display mt-6 max-w-[16ch] text-[clamp(2.8rem,7vw,7rem)]">
            {title} {accent ? <span className="accent text-lime">{accent}</span> : null}
          </h1>
          {intro ? <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bone/65">{intro}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
