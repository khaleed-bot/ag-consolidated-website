import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { business, contact } from "../../data/contact";
import InstagramIcon from "../ui/InstagramIcon";
import JsonLd from "../ui/JsonLd";
import Reveal from "../ui/Reveal";

const localBusiness = {
  "@type": "LocalBusiness",
  name: contact.company,
  ...(business.cacNumber ? { identifier: { "@type": "PropertyValue", name: "CAC registration number", value: business.cacNumber } } : {}),
  ...(business.tradingSince ? { foundingDate: String(business.tradingSince) } : {}),
  telephone: contact.phoneHref.replace("tel:", ""),
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Suite 10, Noble Plaza, Area 10, Garki",
    addressLocality: "Abuja",
    addressRegion: "FCT",
    addressCountry: "NG",
  },
  areaServed: "Nigeria",
  hasMap: contact.mapsHref,
  sameAs: [contact.googleProfileUrl, contact.instagramUrl].filter(Boolean),
};

export default function Location() {
  return (
    <section id="location" aria-labelledby="location-heading" className="bg-bone-warm py-20 sm:py-24">
      <JsonLd data={localBusiness} />
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <Reveal>
          <h2 id="location-heading" className="display text-[clamp(2.4rem,5vw,4.6rem)] text-ink">
            Branding company <span className="accent text-lime-olive">in Abuja.</span>
          </h2>
          <address className="mt-10 space-y-5 not-italic text-ink/75">
            <p className="flex items-start gap-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-lime-olive" strokeWidth={1.5} aria-hidden="true" /> {contact.addressLines.join(", ")}
            </p>
            <a className="flex items-center gap-4 transition hover:text-forest" href={contact.phoneHref}>
              <Phone className="h-5 w-5 shrink-0 text-lime-olive" strokeWidth={1.5} aria-hidden="true" /> {contact.phoneDisplay}
            </a>
            <a className="flex items-center gap-4 break-all transition hover:text-forest" href={`mailto:${contact.email}`}>
              <Mail className="h-5 w-5 shrink-0 text-lime-olive" strokeWidth={1.5} aria-hidden="true" /> {contact.email}
            </a>
            {contact.instagramUrl ? (
              <a className="flex items-center gap-4 transition hover:text-forest" href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                <InstagramIcon className="h-5 w-5 shrink-0 text-lime-olive" /> {contact.instagramHandle}
              </a>
            ) : null}
          </address>
          <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer" className="group mt-10 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-semibold text-bone transition hover:bg-lime hover:text-forest-deep">
            Get directions <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" aria-hidden="true" />
          </a>
        </Reveal>
        <iframe
          title="Map showing A&G Consolidated Graphics, Noble Plaza, Area 10, Garki, Abuja"
          src={`https://www.google.com/maps?q=${encodeURIComponent(contact.mapsEmbedQuery ?? "Noble Plaza Area 10 Garki Abuja")}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-[22rem] w-full border-0 bg-ink/5 sm:h-[30rem]"
        />
      </div>
    </section>
  );
}
