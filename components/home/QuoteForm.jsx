"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { capabilities } from "../../data/services";
import { quoteRequestLink } from "../../lib/whatsapp";
import FormField from "../ui/FormField";

const HAS_ARTWORK = "Yes, I have my design ready";
const NEEDS_DESIGN = "No, I need design help";

export default function QuoteForm() {
  const [artwork, setArtwork] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    window.open(quoteRequestLink(data), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-x-8 gap-y-4 border border-bone/12 bg-forest/60 p-6 backdrop-blur sm:p-10 md:grid-cols-2">
      <FormField name="name" placeholder="Full name *" aria-label="Full name" autoComplete="name" required />
      <FormField name="company" placeholder="Company" aria-label="Company name" autoComplete="organization" />
      <FormField name="phone" type="tel" placeholder="Phone number *" aria-label="Phone number" autoComplete="tel" required />
      <FormField name="email" type="email" placeholder="Email address" aria-label="Email address" autoComplete="email" />
      <FormField as="select" name="service" aria-label="Service required" className="md:col-span-2" defaultValue="" required>
        <option value="" disabled>Service required *</option>
        {capabilities.map(({ title }) => (
          <option key={title} value={title}>{title}</option>
        ))}
        <option value="Something else">Something else</option>
      </FormField>
      <fieldset className="mt-4 md:col-span-2">
        <legend className="text-[1.05rem] text-bone/70">Do you have artwork? *</legend>
        <div className="mt-4 flex flex-wrap gap-3">
          {[HAS_ARTWORK, NEEDS_DESIGN].map((option) => (
            <label
              key={option}
              className={`relative cursor-pointer rounded-full border px-5 py-3 text-sm font-medium transition focus-within:ring-2 focus-within:ring-lime focus-within:ring-offset-2 focus-within:ring-offset-forest-deep ${
                artwork === option ? "border-lime bg-lime text-forest-deep" : "border-bone/25 text-bone/75 hover:border-bone hover:text-bone"
              }`}
            >
              <input type="radio" name="artwork" value={option} checked={artwork === option} onChange={() => setArtwork(option)} className="sr-only" required />
              {option}
            </label>
          ))}
        </div>
        <p className="mt-3 text-sm text-bone/60" aria-live="polite">
          {artwork === HAS_ARTWORK ? "Please attach your file in WhatsApp once the chat opens. It can't be sent from this form." : null}
          {artwork === NEEDS_DESIGN ? "No problem. Describe what you have in mind below and we'll help with the design." : null}
        </p>
      </fieldset>
      <FormField as="textarea" name="details" aria-label="Project description" className="min-h-32 resize-none md:col-span-2" placeholder="Tell us about the project: what, how many, where, and by when? *" required />
      <button
        type="submit"
        className="group mt-6 inline-flex items-center justify-between gap-4 rounded-full bg-lime py-2 pl-8 pr-2 text-sm font-semibold text-forest-deep transition hover:bg-bone md:col-span-2"
      >
        Send request on WhatsApp
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-deep text-lime transition duration-500 group-hover:rotate-45">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </button>
      <p className="text-sm text-bone/50 md:col-span-2" aria-live="polite">
        {sent
          ? `WhatsApp opened with your request. Press send there${artwork === HAS_ARTWORK ? ", then attach your artwork in the chat," : ""} and we will reply shortly.`
          : "Opens WhatsApp with your details filled in. We usually reply the same day."}
      </p>
    </form>
  );
}
