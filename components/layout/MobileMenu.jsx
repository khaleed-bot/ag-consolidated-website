"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { generalQuoteLink } from "../../data/contact";
import { services } from "../../data/services";
import NavigationLink from "./NavigationLink";

export default function MobileMenu({ isOpen, onClose, navItems, activeHref, onNavigate }) {
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleNavigate = (href) => {
    onNavigate(href);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            className="fixed inset-0 z-40 bg-black/30 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={onClose}
          />

          <motion.aside
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed right-0 top-0 z-50 flex h-screen w-[320px] max-w-[88vw] flex-col overflow-y-auto bg-white px-7 pb-8 pt-[104px] text-ink shadow-[-24px_0_60px_rgba(17,17,17,0.14)] lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col items-start gap-7 pb-10">
              {navItems.map((item) => {
                const link = (
                  <NavigationLink
                    key={item.href}
                    href={item.href}
                    isActive={activeHref === item.href}
                    variant="mobile"
                    onClick={() => handleNavigate(item.href)}
                  >
                    {item.label}
                  </NavigationLink>
                );
                if (item.href !== "/services") return link;
                return (
                  <div key={item.href} className="w-full">
                    <div className="flex items-center justify-between">
                      {link}
                      <button
                        type="button"
                        aria-label="Show services"
                        aria-expanded={servicesOpen}
                        aria-controls="mobile-services"
                        onClick={() => setServicesOpen((v) => !v)}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E01A]"
                      >
                        <ChevronDown className={`h-5 w-5 transition ${servicesOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                      </button>
                    </div>
                    <ul id="mobile-services" hidden={!servicesOpen} className="mt-4 border-l border-ink/15 pl-5">
                      {services.map(({ slug, title }) => (
                        <li key={slug}>
                          <a href={`/services/${slug}`} onClick={() => handleNavigate(item.href)} className="block py-2.5 font-medium text-ink/75">{title}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </nav>

            <a
              href={generalQuoteLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex h-[52px] shrink-0 items-center justify-center rounded-full bg-forest px-7 text-sm font-semibold tracking-[0.06em] text-white transition duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-[0_14px_30px_rgba(17,17,17,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E01A] focus-visible:ring-offset-4 focus-visible:ring-offset-white"
              onClick={onClose}
            >
              Request a Quote
            </a>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
