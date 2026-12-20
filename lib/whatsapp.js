import { whatsappLink } from "../data/contact";
import { getBrand, getCategory } from "../data/portfolio";

// Prefilled WhatsApp links. The number itself lives in data/contact.js.

export function similarWorkLink(project) {
  const brand = getBrand(project.brand);
  const category = getCategory(project.category);
  const forBrand = brand ? ` for ${brand.name}` : "";
  const inCategory = category ? ` (${category.title})` : "";
  return whatsappLink(`Hi A&G, I'd like something similar to your ${project.title}${forBrand}${inCategory}. Ref: ${project.slug}`);
}

export function serviceQuoteLink(service) {
  return whatsappLink(`Hi A&G, I'd like a quote for ${service.title.toLowerCase()}.`);
}

export function quoteRequestLink(data) {
  return whatsappLink(
    [
      "Hello A&G, I would like a quote.",
      `Name: ${data.name}`,
      `Company: ${data.company || "-"}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email || "-"}`,
      `Service: ${data.service}`,
      `Do you have artwork? ${data.artwork}`,
      `Details: ${data.details}`,
    ].join("\n"),
  );
}
