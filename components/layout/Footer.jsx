import { ArrowUpRight } from "lucide-react";
import { contact, whatsappLink } from "../../data/contact";
import { navItems } from "../../data/navigation";
import CompanyProfileButton from "../ui/CompanyProfileButton";
import GoogleRating from "../ui/GoogleRating";
import Logo from "../ui/Logo";

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink pt-20 text-bone">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-14 border-b border-bone/10 pb-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo src="/logo/full-logo-white.png" width={1200} height={325} className="h-auto w-64" />
            <p className="mt-6 max-w-sm text-bone/55">Transforming brands, creating impressions. Print, signage, environments and experiential branding from Abuja.</p>
            <a
              className="group mt-8 inline-flex items-center gap-3 rounded-full border border-bone/25 px-6 py-3 text-sm font-semibold transition hover:border-lime hover:bg-lime hover:text-forest-deep"
              href={whatsappLink("Hello A&G, I'd like to talk about a project.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </a>
            <div className="mt-4 flex flex-col items-start gap-4 empty:hidden">
              <CompanyProfileButton />
              <GoogleRating />
            </div>
          </div>
          <div>
            <p className="label text-lime">Explore</p>
            <ul className="mt-6 space-y-3 text-bone/70">
              {navItems.map((item) => (
                <li key={item.href}><a className="transition hover:text-lime" href={item.href}>{item.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label text-lime">Contact</p>
            <ul className="mt-6 space-y-3 text-bone/70">
              <li><a className="transition hover:text-lime" href={contact.phoneHref}>{contact.phoneDisplay}</a></li>
              <li><a className="break-all transition hover:text-lime" href={`mailto:${contact.email}`}>{contact.email}</a></li>
              {contact.instagramUrl ? (
                <li><a className="transition hover:text-lime" href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram {contact.instagramHandle}</a></li>
              ) : null}
            </ul>
          </div>
          <div>
            <p className="label text-lime">Studio</p>
            <a className="mt-6 block text-bone/70 transition hover:text-lime" href={contact.mapsHref} target="_blank" rel="noopener noreferrer">
              {contact.addressLines.map((line) => <span key={line} className="block">{line}</span>)}
            </a>
          </div>
        </div>
        <p aria-hidden="true" className="display select-none overflow-hidden whitespace-nowrap py-6 text-center text-[clamp(3rem,14.5vw,14rem)] leading-none text-bone/[0.06]">
          A&amp;G Branding
        </p>
        <div className="flex flex-col justify-between gap-3 border-t border-bone/10 py-6 text-xs text-bone/40 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {contact.company}. All rights reserved.</p>
          <p>Print · Brand · Experience</p>
        </div>
      </div>
    </footer>
  );
}
