"use client";

import { useEffect, useRef } from "react";

// Short muted clips for a project. Each plays on loop while it is on screen
// and pauses when scrolled away, so the page stays light. Tap shows controls.
function Clip({ video, title }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="overflow-hidden bg-forest-deep">
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        muted
        loop
        playsInline
        controls
        preload="none"
        aria-label={video.label ? `${title} — ${video.label}` : `${title} — video`}
        className={`w-full object-cover ${video.portrait === false ? "aspect-video" : "aspect-[9/16]"}`}
      />
      {video.label ? <figcaption className="label px-4 py-3 text-[0.65rem] text-bone/60">{video.label}</figcaption> : null}
    </figure>
  );
}

export default function VideoReel({ videos, title }) {
  if (!videos?.length) return null;
  return (
    <div className="mt-16">
      <p className="label mb-6 text-lime-olive">On site</p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {videos.map((v) => <Clip key={v.src} video={v} title={title} />)}
      </div>
    </div>
  );
}
