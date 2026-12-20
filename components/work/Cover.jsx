import { getCategory } from "../../data/portfolio";

// Shows the project's cover photo, or an on-brand "photography in progress"
// panel until professionally edited photos are added.
export default function Cover({ project, className = "", sizes = "md" }) {
  const src = project.cover ?? project.images?.[0];
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={project.title} className={`h-full w-full object-cover ${className}`} loading="lazy" />
    );
  }
  const category = getCategory(project.category);
  return (
    <div className={`grain relative h-full w-full overflow-hidden bg-forest ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(183,224,26,0.22),transparent_45%),linear-gradient(160deg,#133626_0%,#0B2318_55%,#06140D_100%)]" />
      <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full border border-lime/20" />
      <div className="absolute -right-4 -top-4 h-48 w-48 rounded-full border border-lime/10" />
      <p className={`accent absolute left-6 text-bone/15 ${sizes === "lg" ? "bottom-[42%] text-[clamp(4rem,10vw,9rem)] sm:left-10" : "bottom-[40%] text-6xl"}`}>
        A&amp;G
      </p>
      <p className={`label absolute text-[0.6rem] text-bone/40 ${sizes === "lg" ? "right-6 top-32 sm:right-10" : "left-6 top-6"}`}>
        {sizes === "lg" ? `${category?.title ?? ""} · Photography in progress` : "Photography in progress"}
      </p>
    </div>
  );
}
