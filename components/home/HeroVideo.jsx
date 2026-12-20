"use client";

import { useEffect, useState } from "react";

// The hero film only loads on larger screens, and never for visitors on data-saver
// or reduced-motion settings. Phones get the still background instead, so the
// page stays fast on mobile data.
export default function HeroVideo({ src, poster }) {
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection?.saveData === true;
    setPlay(wide && !calm && !saveData);
  }, []);

  if (!play) {
    return poster ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={poster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
    ) : null;
  }

  return (
    <video
      className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
      aria-hidden="true"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
