import { Star } from "lucide-react";
import { business } from "../../data/contact";

// Hidden until the rating, review count and link are all set in data/contact.js.
export default function GoogleRating({ className = "" }) {
  const { googleRating, googleReviewCount, googleReviewsUrl } = business;
  if (!googleRating || !googleReviewCount || !googleReviewsUrl) return null;
  return (
    <a
      href={googleReviewsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full border border-current px-4 py-2 text-sm font-medium transition hover:border-lime-olive ${className}`}
    >
      <Star className="h-4 w-4 fill-lime-olive text-lime-olive" aria-hidden="true" />
      {googleRating} on Google · {googleReviewCount} reviews
    </a>
  );
}
