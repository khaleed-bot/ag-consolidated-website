import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { projectsIn } from "../../../data/portfolio";
import { getService, services } from "../../../data/services";
import { serviceQuoteLink } from "../../../lib/whatsapp";
import CompanyProfileButton from "../../../components/ui/CompanyProfileButton";
import PageHero from "../../../components/ui/PageHero";
import Reveal from "../../../components/ui/Reveal";
import TrustStrip from "../../../components/ui/TrustStrip";
import ProjectCard from "../../../components/work/ProjectCard";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const title = `${s.seoTitle} | A&G Branding`;
  return {
    title,
    description: s.seoDescription,
    openGraph: { title, description: s.seoDescription, images: ["/logo/mark.png"], type: "website" },
  };
}

function QuoteButton({ service }) {
  return (
    <a
      href={serviceQuoteLink(service)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 rounded-full bg-lime px-8 py-4 text-sm font-semibold text-forest-deep transition hover:bg-bone"
    >
      Get a quote on WhatsApp <MessageCircle className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const related = projectsIn(s.category).slice(0, 6);

  return (
    <>
      <PageHero kicker={<Link href="/services" className="hover:text-bone">Services</Link>} title={s.title} accent="in Abuja." intro={s.intro}>
        <div className="mt-10">
          <QuoteButton service={s} />
        </div>
      </PageHero>

      <section className="bg-bone py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-10 lg:grid-cols-2">
          <Reveal>
            <p className="display text-[clamp(1.5rem,2.4vw,2.2rem)] !leading-[1.2] text-ink">{s.body}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="label text-lime-olive">What&apos;s included</h2>
            <ul className="mt-6 divide-y divide-ink/12 border-y border-ink/12">
              {s.included.map((item) => (
                <li key={item} className="flex items-center gap-4 py-4 font-medium">
                  <Check className="h-5 w-5 shrink-0 text-lime-olive" strokeWidth={1.75} aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {related.length ? (
        <section className="bg-forest-deep py-20 text-bone sm:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="display text-4xl sm:text-5xl">
                Work we&apos;ve <span className="accent text-lime">done.</span>
              </h2>
              <Link href={`/work/${s.category}`} className="group inline-flex items-center gap-3 text-sm font-semibold transition hover:text-lime">
                View all <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
              </Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </div>
          </div>
        </section>
      ) : null}

      <TrustStrip />

      <section className="grain relative overflow-hidden bg-forest py-20 text-bone sm:py-24">
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10">
          <h2 className="display max-w-[18ch] text-[clamp(2.4rem,5vw,4.8rem)]">
            Tell us what you need. <span className="accent text-lime">We&apos;ll quote it.</span>
          </h2>
          <div className="mt-10 flex flex-wrap gap-3">
            <QuoteButton service={s} />
            <CompanyProfileButton />
          </div>
          <nav aria-label="Other services" className="mt-16 flex flex-wrap gap-2 border-t border-bone/12 pt-8">
            {services.filter((o) => o.slug !== s.slug).map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="rounded-full border border-bone/20 px-4 py-2 text-sm text-bone/70 transition hover:border-bone hover:text-bone">
                {o.title}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}
