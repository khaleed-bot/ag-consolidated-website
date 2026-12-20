import Link from "next/link";
import PageHero from "../components/ui/PageHero";

export default function NotFound() {
  return (
    <PageHero kicker="404" title="This page" accent="isn't here." intro="It may have moved while we rebuild our portfolio.">
      <Link href="/work" className="mt-10 inline-flex rounded-full bg-lime px-7 py-4 text-sm font-semibold text-forest-deep">Browse our work</Link>
    </PageHero>
  );
}
