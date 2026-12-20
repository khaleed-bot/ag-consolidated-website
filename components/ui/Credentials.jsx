import { business } from "../../data/contact";
import { brands } from "../../data/portfolio";
import GoogleRating from "./GoogleRating";

// Small badges. Any fact still null in data/contact.js is left out.
export default function Credentials() {
  const badges = [
    business.cacNumber ? `CAC registered · ${business.cacNumber}` : null,
    brands.length ? `${brands.length} brands on our client list` : null,
  ].filter(Boolean);
  return (
    <ul aria-label="Credentials" className="mt-10 flex flex-wrap items-center gap-3 text-ink/75">
      {badges.map((text) => (
        <li key={text} className="rounded-full border border-ink/20 px-4 py-2 text-sm font-medium">{text}</li>
      ))}
      <li className="empty:hidden"><GoogleRating /></li>
    </ul>
  );
}
