import SectionKicker from "../ui/SectionKicker";

// Dark header for inner pages, so the transparent navbar stays readable.
export default function PageHeader({ kicker, title, accent, intro, children }) {
  return (
    <section className="grain relative overflow-hidden bg-forest-deep pb-16 pt-40 text-bone sm:pt-48">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(183,224,26,0.14),transparent_55%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10">
        <SectionKicker className="text-lime">{kicker}</SectionKicker>
        <h1 className="display mt-6 max-w-[18ch] text-[clamp(2.8rem,7vw,6.5rem)]">
          {title} {accent ? <span className="accent text-lime">{accent}</span> : null}
        </h1>
        {intro ? <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bone/65">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}
