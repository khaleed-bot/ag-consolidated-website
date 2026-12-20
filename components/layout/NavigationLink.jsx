export default function NavigationLink({ href, children, isActive = false, variant = "desktop", onClick }) {
  const isMobile = variant === "mobile";

  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={`group relative w-fit font-semibold transition-colors duration-200 hover:text-[#7CB510] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E01A] focus-visible:ring-offset-4 ${
        isMobile
          ? "text-4xl tracking-[0.02em] focus-visible:ring-offset-white"
          : "py-2 text-sm tracking-[0.08em] focus-visible:ring-offset-transparent"
      } ${isActive ? "text-[#7CB510]" : ""}`}
    >
      {children}
      <span
        className={`absolute left-1/2 h-px -translate-x-1/2 bg-[#7CB510] transition-all duration-200 ${
          isMobile ? "-bottom-2" : "bottom-0"
        } ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
      />
    </a>
  );
}
