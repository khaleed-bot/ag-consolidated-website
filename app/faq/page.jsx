import { MessageCircle, Plus } from "lucide-react";
import { faqs } from "../../data/faq";
import { whatsappLink } from "../../data/contact";
import JsonLd from "../../components/ui/JsonLd";
import PageHero from "../../components/ui/PageHero";

const title = "FAQ: Turnaround, Installation, Payment | A&G Branding";
const description = "Answers for buyers and procurement teams: timelines, installation across Nigeria, site surveys, artwork, materials, payment terms and company registration.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, images: ["/logo/mark.png"], type: "website" },
};

const faqPage = {
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqPage} />
      <PageHero kicker="FAQ" title="Questions buyers" accent="ask us." intro="What procurement and marketing teams usually want to know before they place an order." />
      <section className="bg-bone py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-10">
          <div className="border-t border-ink/15">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group border-b border-ink/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-semibold tracking-tight transition hover:text-lime-olive focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-olive [&::-webkit-details-marker]:hidden">
                  {q}
                  <Plus className="h-5 w-5 shrink-0 text-lime-olive transition group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="max-w-2xl pb-8 text-lg leading-relaxed text-ink/65">{a}</p>
              </details>
            ))}
          </div>
          <a
            href={whatsappLink("Hi A&G, I have a question.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-semibold text-bone transition hover:bg-lime hover:text-forest-deep"
          >
            Ask something else on WhatsApp <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
