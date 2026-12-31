"use client";

import { useCallback, useEffect, useState } from "react";
import Reveal from "../ui/Reveal";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function Gallery({ images, title }) {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {images.map((src, i) => (
          <Reveal key={src} className="mb-4 break-inside-avoid">
          <button type="button" onClick={() => setOpen(i)} className="block w-full overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-lime">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`${title} — photo ${i + 1}`} loading="lazy" className="w-full transition duration-700 hover:scale-[1.03]" />
          </button>
          </Reveal>
        ))}
      </div>
      {open !== null ? (
        <div role="dialog" aria-modal="true" aria-label={`${title} gallery`} className="fixed inset-0 z-[60] flex items-center justify-center bg-forest-deep/95 p-4 backdrop-blur" onClick={close}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[open]} alt={`${title} — photo ${open + 1}`} className="max-h-[86vh] max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <button type="button" aria-label="Close" onClick={close} className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-bone/30 text-bone hover:bg-bone hover:text-forest-deep"><X className="h-5 w-5" /></button>
          {images.length > 1 ? (
            <>
              <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-5 flex h-12 w-12 items-center justify-center rounded-full border border-bone/30 text-bone hover:bg-bone hover:text-forest-deep"><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-5 flex h-12 w-12 items-center justify-center rounded-full border border-bone/30 text-bone hover:bg-bone hover:text-forest-deep"><ChevronRight className="h-5 w-5" /></button>
            </>
          ) : null}
          <p className="label absolute bottom-6 text-bone/60">{open + 1} / {images.length}</p>
        </div>
      ) : null}
    </>
  );
}
