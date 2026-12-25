export const contact = {
  company: "A&G Consolidated Graphics Ltd",
  phoneDisplay: "0703 748 4248",
  phoneHref: "tel:+2347037484248",
  whatsappNumber: "2347037484248",
  email: "agconsolidatedgraphics@gmail.com",
  addressLines: ["Suite 10, Noble Plaza", "Area 10, Garki, Abuja"],
  // Google Business Profile (approved 25 Dec 2026). Used for "Get directions" links.
  instagramUrl: "https://www.instagram.com/agconsolidated",
  instagramHandle: "@agconsolidated",
  googleProfileUrl: "https://share.google/mZSiLJPpATuFeM4js",
  mapsHref: "https://share.google/mZSiLJPpATuFeM4js",
  // What the embedded map searches for, so it lands on the business pin.
  mapsEmbedQuery: "A&G Consolidated Graphics Ltd, Noble Plaza, Area 10, Garki, Abuja",
};

export const whatsappLink = (text) =>
  `https://wa.me/${contact.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// One-tap quote request used by the header button on every page.
export const generalQuoteLink = whatsappLink("Hi A&G, I'd like to request a quote.");

// Business facts. Anything left as null stays hidden on the site, so fill these
// in only with confirmed details.
export const business = {
  // Google reviews badge: needs all three. Example: 4.8, 37, "https://g.page/..."
  googleRating: null,
  googleReviewCount: null,
  googleReviewsUrl: null,
  // Put the PDF in /public, then set this to "/company-profile.pdf"
  companyProfilePdf: null,
  // CAC registration number.
  cacNumber: "RC 1806349",
  // Year the business started trading, under earlier names before A&G.
  // Not shown on the site: only in the data search engines read.
  tradingSince: 2014,
};
