import { brands, categories, projects, projectsFor, projectsIn } from "../data/portfolio";
import { services } from "../data/services";

const site = "https://agconsolidatedgraphics.com.ng";

// Built from the same data as the pages. `projects` leaves out jobs that have
// no photos yet, so hidden jobs never appear here.
export default function sitemap() {
  return [
    "/",
    "/work",
    "/services",
    "/clients",
    "/contact",
    "/faq",
    ...services.map((s) => `/services/${s.slug}`),
    ...categories.filter((c) => projectsIn(c.slug).length).map((c) => `/work/${c.slug}`),
    ...projects.map((p) => `/projects/${p.slug}`),
    ...brands.filter((b) => projectsFor(b.slug).length).map((b) => `/brands/${b.slug}`),
  ].map((path) => ({ url: `${site}${path}` }));
}
