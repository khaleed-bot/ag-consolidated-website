import WordReveal from "./WordReveal";

export default function PageHero({ kicker, title, accent, intro, children }) {
  return (
    <section className="grain relative overflow-hidden bg-forest-deep pb-16 pt-40 text-bone sm:pb-20 sm:pt-48">
      <div className="absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-lime/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10">
        <div>
          {kicker ? (
            <p className="label flex items-center gap-4 text-lime">
              <span className="h-px w-10 bg-lime" aria-hidden="true" />
              {kicker}
            </p>
          ) : null}
          <h1 className="display mt-6 max-w-[16ch] text-[clamp(2.8rem,7vw,7rem)]">
            <WordReveal text={title} accent={accent} step={0.07} />
          </h1>
          {intro ? <p className="mt-8 max-w-2xl animate-rise text-lg leading-relaxed text-bone/65 [animation-delay:0.4s]">{intro}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
