import Link from "next/link";
import Reveal from "../ui/Reveal";
import { projects } from "../../data/portfolio";

export default function LogoWall({ brands, linkToBrand = true }) {
  return (
    <ul className="grid grid-cols-2 border-l border-t border-ink/12 sm:grid-cols-3 lg:grid-cols-5">
      {[...brands].sort((a, b) => (b.logo ? 1 : 0) - (a.logo ? 1 : 0)).map((b, i) => {
        const count = projects.filter((p) => p.brand === b.slug || p.alsoBrands?.includes(b.slug)).length;
        const inner = (
          <>
            {b.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={b.logo} alt={b.name} style={{ height: `${Math.min(80, Math.max(30, 64 / Math.sqrt(b.logoRatio ?? 2) * 1.25))}px` }} className="w-auto max-w-[78%] object-contain opacity-70 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0" />
            ) : (
              <span className="display text-center text-xl text-ink/70 transition group-hover:text-forest sm:text-2xl">{b.name}</span>
            )}
            {count ? <span className="label absolute bottom-3 right-4 text-[0.6rem] text-ink/35 group-hover:text-lime-olive">{count} job{count > 1 ? "s" : ""}</span> : null}
          </>
        );
        const cls = "group relative flex h-36 items-center justify-center border-b border-r border-ink/12 bg-white px-6 transition-colors hover:bg-bone";
        return (
          <Reveal as="li" key={b.slug} y={0} delay={(i % 5) * 0.05}>
            {linkToBrand && count ? <Link href={`/brands/${b.slug}`} className={cls}>{inner}</Link> : <div className={cls}>{inner}</div>}
          </Reveal>
        );
      })}
    </ul>
  );
}
