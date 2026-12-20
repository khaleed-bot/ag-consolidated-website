import { MessageCircle } from "lucide-react";
import { similarWorkLink } from "../../lib/whatsapp";

const styles = {
  // Full-width bar that sits under a project card.
  bar: "flex w-full items-center justify-between gap-4 border border-t-0 border-bone/10 bg-forest px-6 py-4 text-bone hover:bg-lime hover:text-forest-deep sm:px-8",
  // Standalone button for the project page.
  pill: "inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-bone hover:bg-lime hover:text-forest-deep",
};

export default function RequestSimilar({ project, variant = "bar" }) {
  return (
    <a
      href={similarWorkLink(project)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Request similar work to ${project.title} on WhatsApp`}
      className={`text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-lime ${styles[variant]}`}
    >
      Request similar work <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
