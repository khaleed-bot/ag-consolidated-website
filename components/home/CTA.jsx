import { Mail, MapPin, Phone } from "lucide-react";
import { contact } from "../../data/contact";
import QuoteForm from "./QuoteForm";
import CompanyProfileButton from "../ui/CompanyProfileButton";
import InstagramIcon from "../ui/InstagramIcon";
import Reveal from "../ui/Reveal";
import SectionKicker from "../ui/SectionKicker";

export default function CTA({ index = "07" }) {
  return (
    <section id="quote" className="grain relative overflow-hidden bg-forest-deep py-24 text-bone sm:py-32">
      <div className="absolute -right-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-lime/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <SectionKicker index={index} className="text-lime">Request a Quote</SectionKicker>
          <h2 className="display mt-6 text-[clamp(2.8rem,6vw,6rem)]">
            Give your next project the <span className="accent text-lime">finish it deserves.</span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-bone/60">
            Tell us what you need branded, where and by when. We reply with ideas and a clear quote.
          </p>
          <div className="mt-12 space-y-5 border-t border-bone/12 pt-10 text-bone/75">
            <a className="flex items-center gap-4 transition hover:text-lime" href={contact.phoneHref}>
              <Phone className="h-5 w-5 text-lime" strokeWidth={1.5} /> {contact.phoneDisplay}
            </a>
            <a className="flex items-center gap-4 break-all transition hover:text-lime" href={`mailto:${contact.email}`}>
              <Mail className="h-5 w-5 shrink-0 text-lime" strokeWidth={1.5} /> {contact.email}
            </a>
            <a className="flex items-start gap-4 transition hover:text-lime" href={contact.mapsHref} target="_blank" rel="noopener noreferrer">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-lime" strokeWidth={1.5} /> {contact.addressLines.join(", ")}
            </a>
            {contact.instagramUrl ? (
              <a className="flex items-center gap-4 transition hover:text-lime" href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                <InstagramIcon className="h-5 w-5 shrink-0 text-lime" /> {contact.instagramHandle}
              </a>
            ) : null}
          </div>
          <CompanyProfileButton className="mt-10" />
        </Reveal>
        <Reveal delay={0.12}>
          <QuoteForm />
        </Reveal>
      </div>
    </section>
  );
}
