import { Building2, FileCheck, MapPin, Megaphone, MessageCircle, PaintRoller, Palette, Printer, ReceiptText, Ruler, Truck } from "lucide-react";

export const capabilities = [
  {
    icon: Palette,
    title: "Brand & Campaign Design",
    text: "Identity systems, campaign art direction, launch materials, packaging, and communication design.",
    items: ["Identity systems", "Campaign art direction", "Packaging", "Launch collateral"],
  },
  {
    icon: Printer,
    title: "Large Format Production",
    text: "Banners, wall graphics, retail displays, posters, stickers, backdrops, and high-impact print assets.",
    items: ["Banners & backdrops", "Wall graphics", "Retail displays", "Stickers & decals"],
  },
  {
    icon: Building2,
    title: "Environmental Branding",
    text: "Office, supermarket, retail, and event spaces transformed through signage and spatial graphics.",
    items: ["Offices & receptions", "Supermarkets & retail", "Showrooms", "Spatial graphics"],
  },
  {
    icon: Truck,
    title: "Vehicle & Fleet Branding",
    text: "Premium wraps and fleet branding systems engineered for visibility, consistency, and durability.",
    items: ["Full & partial wraps", "Fleet livery rollouts", "Vans, trucks & tricycles", "Reflective graphics"],
  },
  {
    icon: Megaphone,
    title: "Activations & Events",
    text: "Stage branding, booths, launches, exhibitions, activations, medals, plaques, and corporate souvenirs.",
    items: ["Stage & arch builds", "Booths & exhibitions", "Awards & plaques", "Corporate souvenirs"],
  },
  {
    icon: Ruler,
    title: "Signage & Fabrication",
    text: "Indoor and outdoor signs, wayfinding, illuminated signage, shopfront graphics, and installation.",
    items: ["Illuminated & neon signs", "Shopfronts & fascia", "Wayfinding", "Installation crews"],
  },
];

export const process = [
  { title: "Discover", text: "We learn the brief, the sites, the audience and the deadline." },
  { title: "Design", text: "Concepts, mock-ups and production-ready artwork for your sign-off." },
  { title: "Produce", text: "Printing and fabrication in-house, with colour held to your brand." },
  { title: "Install", text: "Our own crews install on site, in Abuja or anywhere in Nigeria." },
  { title: "Deliver", text: "Completion photos, a clean hand-over, and support after launch." },
];

export const reasons = [
  { title: "Creative meets craft", text: "Senior creative direction paired with practical production knowledge." },
  { title: "One team, end to end", text: "From idea to fabrication to installation, with a single point of contact." },
  { title: "Corporate-grade finish", text: "Materials, finishing and rollout discipline that big brands expect." },
  { title: "Built for deadlines", text: "Responsive execution for events, retail, activations and multi-site campaigns." },
];

export const trustPoints = [
  { icon: FileCheck, title: "Artwork proofed first", text: "You see and approve the artwork before anything goes into production." },
  { icon: ReceiptText, title: "Clear quote upfront", text: "You know what the job costs before work starts." },
  { icon: MessageCircle, title: "Fast answers on WhatsApp", text: "Message us directly, with photos, sizes or questions." },
  { icon: MapPin, title: "Installed nationwide", text: "Based in Abuja, with installation crews working across Nigeria." },
];

// Service pages: each entry becomes /services/<slug>.
// - category: the data/portfolio.js category whose projects appear on the page.
//   The project section hides itself while that category is empty.
// - seoTitle / seoDescription: what Google shows.
export const services = [
  {
    slug: "vehicle-branding",
    icon: Truck,
    title: "Vehicle branding",
    category: "vehicle-branding",
    short: "Vans, trucks, buses and full fleets.",
    seoTitle: "Vehicle Branding in Abuja, Nigeria",
    seoDescription: "Vehicle branding in Abuja, Nigeria: full and partial wraps, fleet livery and reflective graphics for vans, trucks and buses. Request a quote on WhatsApp.",
    intro: "Vehicle wraps and fleet graphics that keep your brand moving through every street you drive on.",
    body: "From one delivery van to a full fleet, we design, print and apply the graphics. Tell us the vehicle type, how many you have and where they are, and we will advise on a full wrap, a partial wrap or cut-out lettering.",
    included: ["Full and partial wraps", "Fleet livery rollouts", "Vans, trucks, buses and tricycles", "Reflective graphics", "Artwork fitted to your vehicle", "Printing and application"],
  },
  {
    slug: "signage",
    icon: Ruler,
    title: "Signage",
    category: "signage",
    short: "Illuminated, shopfront and wayfinding.",
    seoTitle: "Signage in Abuja, Nigeria",
    seoDescription: "Signage in Abuja, Nigeria: illuminated and neon signs, shopfront fascias, pylons and wayfinding, fabricated and installed by A&G. Request a quote on WhatsApp.",
    intro: "Signs that make your building easy to find and hard to forget, by day and by night.",
    body: "We design, fabricate and install indoor and outdoor signs for shops, offices and showrooms. Send us a photo of the location and rough measurements, and we will suggest the sign type that suits it.",
    included: ["Illuminated and neon signs", "Shopfront fascias", "Pylon signs", "Wayfinding and directional signs", "Office and reception signs", "Fabrication and installation"],
  },
  {
    slug: "wall-branding",
    icon: PaintRoller,
    title: "Wall branding & murals",
    category: "wall-branding",
    short: "Painted walls, murals and building wraps.",
    seoTitle: "Wall Branding & Murals in Abuja, Nigeria",
    seoDescription: "Wall branding and murals in Abuja, Nigeria: hand-painted walls, murals, wall graphics and building wraps by A&G. Request a quote on WhatsApp.",
    intro: "Painted walls, murals and building wraps that turn a neighbourhood landmark into a brand landmark.",
    body: "We work on single walls, whole buildings and campaigns across several locations. Share the wall's location, its approximate size and a photo, and we will recommend paint, printed graphics or a wrap.",
    included: ["Hand-painted brand walls", "Murals", "Building wraps", "Printed wall graphics", "Office and in-store walls", "Multi-location campaigns"],
  },
  {
    slug: "event-branding",
    icon: Megaphone,
    title: "Event & activation branding",
    category: "events-activations",
    short: "Arches, backdrops, booths and stages.",
    seoTitle: "Event & Activation Branding in Abuja, Nigeria",
    seoDescription: "Event and activation branding in Abuja, Nigeria: branded arches, backdrops, booths and stages, built and installed by A&G. Request a quote on WhatsApp.",
    intro: "Arches, backdrops, booths and stages built for crowds, cameras and tight launch dates.",
    body: "We produce the branded pieces for launches, exhibitions, market activations and corporate events, and set them up on site. Tell us the date, the venue and what you need, and we will plan production around it.",
    included: ["Branded arches", "Backdrops and photo walls", "Booths and exhibition stands", "Stage branding", "Banners and tents", "On-site setup"],
  },
  {
    slug: "large-format-printing",
    icon: Printer,
    title: "Large-format printing",
    category: "print-souvenirs",
    short: "Flex, SAV, banners and backdrops.",
    seoTitle: "Large-Format Printing in Abuja, Nigeria",
    seoDescription: "Large-format printing in Abuja, Nigeria: flex banners, SAV stickers, posters, backdrops and wall graphics by A&G. Request a quote on WhatsApp.",
    intro: "Flex, self-adhesive vinyl (SAV) and banners, printed large and finished ready to use.",
    body: "Send your artwork or ask us to design it. Tell us the size, the quantity and where the print will be used, and we will recommend the right material and finish.",
    included: ["Flex banners", "SAV stickers and decals", "Event backdrops", "Posters", "Wall and window graphics", "Retail displays"],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);
