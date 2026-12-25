"use client";

import { useEffect, useState } from "react";

// Cross-fades between the best job photos. Only the first photo loads with the
// page; the rest load once the page is up, so phones on mobile data stay fast.
// Visitors who ask for reduced motion get the fade without the slow zoom.
export default function HeroSlideshow({ slides, interval = 6000 }) {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    if (slides.length < 2) return undefined;
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), interval);
    return () => clearInterval(id);
  }, [slides.length, interval]);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {slides.map((s, i) => {
        if (i > 0 && !ready) return null;
        const on = i === active;
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s.src}
            src={s.src}
            alt=""
            fetchPriority={i === 0 ? "high" : "low"}
            loading={i === 0 ? "eager" : "lazy"}
            style={{ objectPosition: s.position ?? "65% center" }}
            className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] ease-out motion-reduce:!scale-100 ${
              on ? "scale-[1.06] opacity-100 duration-[1600ms,7000ms]" : "scale-100 opacity-0 duration-[1600ms,0ms]"
            }`}
          />
        );
      })}
      {slides[active]?.label ? (
        <p className="label absolute right-5 top-28 z-10 hidden text-right text-bone/60 sm:right-10 md:block">
          {slides[active].label}
        </p>
      ) : null}
    </div>
  );
}
