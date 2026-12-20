import { business, contact } from "./contact";

export const faqs = [
  {
    q: "How long does a job take?",
    a: "It depends on the size of the job, the materials and the number of locations. Send us your brief and deadline on WhatsApp and we will confirm the current timeline with your quote.",
  },
  {
    q: "Do you install outside Abuja?",
    a: "Yes. We are based in Garki, Abuja, and our installation crews work across Nigeria. List every location when you ask for a quote so that travel and installation are included.",
  },
  {
    q: "Do you carry out site surveys and take measurements?",
    a: "For signage, walls and building wraps, accurate measurements matter. Send us photos, rough sizes and the address, and we will advise whether a site visit is needed and arrange it with you.",
  },
  {
    q: "Can you design the artwork for us?",
    a: "Yes. If your design is ready, send us the file. If not, tell us what you have in mind and we will help with the design.",
  },
  {
    q: "Will we see a proof before production?",
    a: "Yes. You see and approve the artwork before anything goes into production. If something needs changing, tell us at the proof stage. Ask us how many rounds of revisions your quote covers.",
  },
  {
    q: "What materials do you work with?",
    a: "Common materials include flex, self-adhesive vinyl (SAV), vehicle wrap vinyl, reflective vinyl and aluminium composite panel (ACP). If your brand guidelines name a specific material, include it in your brief. Otherwise we will recommend one for the location and how long it needs to last.",
  },
  {
    q: "What are your payment terms?",
    a: "Payment terms, including any deposit and how to pay, are confirmed with your quote before work starts. If your company has its own purchase order or vendor process, tell us early so we can plan for it.",
  },
  {
    q: "Are you registered with the CAC?",
    a: business.cacNumber
      ? `Yes. Our registered name is ${contact.company} and our CAC registration number is ${business.cacNumber}.`
      : `Our company name is ${contact.company}. Contact us on WhatsApp or by email for our registration details and any other documents your procurement team needs.`,
  },
  {
    q: "Do you maintain or replace branding after installation?",
    a: "Contact us on WhatsApp with photos of what needs attention, such as a faded panel, a damaged wrap or a sign that has stopped lighting. We will advise on repair or replacement and quote for it.",
  },
];
