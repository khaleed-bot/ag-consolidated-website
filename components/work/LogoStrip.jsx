import Link from "next/link";
import { projects } from "../../data/portfolio";

// Client logos drifting slowly past. It pauses while someone points at it or
// tabs into it. The second copy only makes the loop seamless, so it is hidden
// from screen readers. With reduced motion on, it is a plain wrapped list.
function Row({ brands, copy = false }) {
  return (
    <ul
      aria-hidden={copy || undefined}
      className={`flex min-w-[100vw] shrink-0 items-center justify-around motion-reduce:min-w-0 motion-reduce:shrink motion-reduce:flex-wrap ${copy ? "motion-reduce:hidden" : ""}`}
    >
      {brands.map((b) => {
        const inner = b.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={b.logo}
            alt={b.name}
            style={{ height: `${Math.min(80, Math.max(30, (64 / Math.sqrt(b.logoRatio ?? 2)) * 1.25))}px` }}
            className="w-auto max-w-[9rem] object-contain opacity-70 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0"
          />
        ) : (
          <span className="display whitespace-nowrap text-2xl text-ink/70">{b.name}</span>
        );
        const cls = "group flex h-32 w-40 items-center justify-center px-4 sm:w-52";
        return (
          <li key={b.slug}>
            {projects.some((p) => p.brand === b.slug || p.alsoBrands?.includes(b.slug)) ? (
              <Link href={`/brands/${b.slug}`} tabIndex={copy ? -1 : undefined} className={cls}>{inner}</Link>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function LogoStrip({ brands }) {
  return (
    <div className="overflow-hidden border-y border-ink/12 bg-white py-6">
      <div className="flex w-max animate-marquee [animation-duration:50s] focus-within:[animation-play-state:paused] hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none">
        <Row brands={brands} />
        <Row brands={brands} copy />
      </div>
    </div>
  );
}
