"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { services } from "../../data/services";
import NavigationLink from "./NavigationLink";

// Desktop "Services" item. Opens on mouse hover, or with the arrow button for
// keyboard and touch. Escape, or moving focus away, closes it.
export default function ServicesMenu({ item, isActive, onNavigate }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div
      className="relative flex items-center gap-1"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <NavigationLink href={item.href} isActive={isActive} onClick={onNavigate}>{item.label}</NavigationLink>
      <button
        ref={toggleRef}
        type="button"
        aria-label="Show services"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((v) => !v)}
        className="rounded-full p-1 transition hover:text-[#7CB510] focus:outline-none focus-visible:ring-2 focus-visible:ring-lime"
      >
        <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div id="services-menu" hidden={!open} className="absolute left-1/2 top-full w-[40rem] -translate-x-1/2 pt-4">
        <div className="border border-ink/10 bg-bone p-4 text-ink shadow-[0_24px_60px_rgba(17,17,17,0.18)]">
          <ul className="grid grid-cols-2 gap-1">
            {services.map(({ slug, icon: Icon, title, short }) => (
              <li key={slug}>
                <a href={`/services/${slug}`} onClick={onNavigate} className="flex h-full items-start gap-4 p-4 transition hover:bg-bone-warm focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-olive">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-lime-olive" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    <span className="block font-semibold">{title}</span>
                    <span className="mt-1 block text-sm text-ink/60">{short}</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a href="/services" onClick={onNavigate} className="flex h-full items-center justify-between gap-4 bg-forest p-4 font-semibold text-bone transition hover:bg-lime hover:text-forest-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-olive">
                All services <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
