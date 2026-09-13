(() => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const onScroll = () => { header?.classList.toggle("is-scrolled", window.scrollY > 12); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
  });
  nav?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    });
  });
  const filters = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-cat]");
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const key = btn.dataset.filter;
      cards.forEach((card) => {
        const show = key === "all" || card.dataset.cat === key;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });
  const lightbox = document.getElementById("lightbox");
  const lightImg = document.getElementById("lightbox-img");
  const lightCap = document.getElementById("lightbox-cap");
  document.querySelectorAll("[data-full]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!lightbox || !lightImg) return;
      lightImg.src = el.dataset.full;
      lightImg.alt = el.getAttribute("alt") || "";
      if (lightCap) lightCap.textContent = el.dataset.caption || "";
      lightbox.classList.add("is-open");
      document.body.classList.add("nav-open");
    });
  });
  lightbox?.querySelector(".lightbox-close")?.addEventListener("click", () => {
    lightbox.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  });
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    }
  });
  const form = document.getElementById("quote-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const lines = [
      `Hello A&G, I would like a quote.`,
      `Name: ${data.name || ""}`,
      `Company: ${data.company || "—"}`,
      `Service: ${data.service || ""}`,
      `Details: ${data.message || ""}`,
    ];
    window.open(`https://wa.me/2347037484248?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
  });
})();
