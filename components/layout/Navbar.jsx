"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import MobileMenu from "./MobileMenu";
import NavigationLink from "./NavigationLink";
import Logo from "../ui/Logo";
import { generalQuoteLink } from "../../data/contact";
import { navItems } from "../../data/navigation";
import ServicesMenu from "./ServicesMenu";

// Tagline left out here: it is unreadable at header size. The footer shows the full logo.
const HEADER_LOGO = "/logo/header-logo.png";
const HEADER_LOGO_WHITE = "/logo/header-logo-white.png";

export default function Navbar() {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > 80);
    const onHashChange = () => {
      const hash = window.location.hash;
      const match = navItems.find((item) => (hash && item.href === `/${hash}`) || (!hash && item.href !== "/" && window.location.pathname.startsWith(item.href)));
      setActiveHref(match?.href ?? "");
    };

    onScroll();
    onHashChange();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHashChange);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [pathname]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <motion.header
      animate={{
        backgroundColor: hasScrolled ? "rgba(244,242,234,0.92)" : "rgba(255,255,255,0)",
        boxShadow: hasScrolled ? "0 10px 34px rgba(17,17,17,0.07)" : "0 0 0 rgba(17,17,17,0)",
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`fixed left-0 top-0 z-50 w-full ${hasScrolled ? "text-ink backdrop-blur-xl" : "text-white"}`}
    >
      <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between px-5 sm:px-10">
        <a
          href="/"
          aria-label="A&G Branding home"
          className="relative flex h-[52px] w-[190px] items-center md:h-[60px] md:w-[222px] focus:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-4 focus-visible:ring-offset-transparent"
          onClick={() => setActiveHref("")}
        >
          <Logo
            src={HEADER_LOGO_WHITE}
            alt="A&G Branding"
            width={840}
            height={227}
            priority
            className={`absolute inset-0 h-full w-full object-left transition-opacity duration-300 ${hasScrolled ? "pointer-events-none opacity-0" : "opacity-100"}`}
          />
          <Logo
            src={HEADER_LOGO}
            alt=""
            width={840}
            height={227}
            priority
            className={`absolute inset-0 h-full w-full object-left transition-opacity duration-300 ${hasScrolled ? "opacity-100" : "pointer-events-none opacity-0"}`}
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className={`hidden items-center gap-7 lg:flex xl:gap-10 ${hasScrolled ? "text-ink" : "text-white"}`}
        >
          {navItems.map((item) =>
            item.href === "/services" ? (
              <ServicesMenu key={item.href} item={item} isActive={activeHref === item.href} onNavigate={() => setActiveHref(item.href)} />
            ) : (
              <NavigationLink
                key={item.href}
                href={item.href}
                isActive={activeHref === item.href}
                onClick={() => setActiveHref(item.href)}
              >
                {item.label}
              </NavigationLink>
            ),
          )}
        </nav>

        <a
          href={generalQuoteLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden h-[52px] items-center justify-center rounded-full border px-7 text-sm font-semibold tracking-[0.06em] transition duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-[0_14px_30px_rgba(17,17,17,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-4 focus-visible:ring-offset-transparent lg:inline-flex ${
            hasScrolled
              ? "border-ink bg-transparent text-ink hover:bg-forest-deep hover:text-white"
              : "border-white/85 bg-transparent text-white"
          }`}
        >
          Request a Quote
        </a>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className={`relative z-[60] inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/30 transition hover:text-lime-olive focus:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-4 focus-visible:ring-offset-transparent lg:hidden ${isMenuOpen ? "text-ink" : ""}`}
          onClick={() => setIsMenuOpen((value) => !value)}
        >
          <span className="sr-only">{isMenuOpen ? "Close navigation menu" : "Open navigation menu"}</span>
          <motion.span
            className="absolute h-px w-5 bg-current"
            animate={isMenuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="absolute h-px w-5 bg-current"
            animate={isMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="absolute h-px w-5 bg-current"
            animate={isMenuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 6 }}
            transition={{ duration: 0.2 }}
          />
        </button>
      </div>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={closeMenu}
        navItems={navItems}
        activeHref={activeHref}
        onNavigate={setActiveHref}
      />
    </motion.header>
  );
}
