// ---------------------------------------------------------------------------
// A&G PORTFOLIO — the single source of truth for every job on the site.
//
// To add a project: copy one block in `projects`, give it a unique `slug`,
// pick a `category` and `brand` from the lists below, and list its photos in
// `images` (files go in /public/projects/<slug>/). Leave `images` empty until
// the professionally edited photos are ready: the site shows a clean
// "photography in progress" panel instead.
// ---------------------------------------------------------------------------

export const categories = [
  {
    slug: "vehicle-branding",
    title: "Vehicle Branding",
    short: "Vans, trucks, buses and full fleets.",
    blurb:
      "Full and partial wraps, fleet livery rollouts and reflective graphics that keep a brand moving through every street it drives on.",
  },
  {
    slug: "signage",
    title: "Signage",
    short: "Illuminated, shopfront and wayfinding.",
    blurb:
      "Illuminated and neon signs, shopfront fascias, pylons and wayfinding, fabricated in-house and installed by our own crews.",
  },
  {
    slug: "wall-branding",
    title: "Wall Branding",
    short: "Painted walls, murals and building wraps.",
    blurb:
      "Hand-painted walls, murals and full building wraps that turn a neighbourhood landmark into a brand landmark.",
  },
  {
    slug: "events-activations",
    title: "Events & Activations",
    short: "Arches, stages, booths and launches.",
    blurb:
      "Branded arches, stages, backdrops, booths and market activations built for crowds, cameras and tight launch dates.",
  },
  {
    slug: "interiors-retail",
    title: "Interiors & Retail",
    short: "Showrooms, offices and in-store.",
    blurb:
      "Showrooms, receptions, supermarket and in-store branding that make the space itself say the brand's name.",
  },
  {
    slug: "print-souvenirs",
    title: "Print & Souvenirs",
    short: "Large format, apparel, awards and gifts.",
    blurb:
      "Large-format print, branded apparel, awards, plaques and corporate souvenirs finished to the same standard as our builds.",
  },
];

// Project size, shown as a badge and usable as a filter.
export const scales = [
  { slug: "flagship", title: "Flagship", note: "Major builds and landmark installs" },
  { slug: "rollout", title: "Rollout", note: "Multi-site or multi-vehicle programmes" },
  { slug: "standard", title: "Standard", note: "Single-site jobs" },
];

// Every brand we have worked for. `logo` points to a file in /public/clients/
// (SVG preferred, white or single-colour PNG also fine). Leave it null until
// the official file is in hand; the site shows the brand name instead.
// `logoRatio` is width / height of the file, used to size logos evenly.
export const brands = [
  { slug: "indomie", name: "Indomie", group: "tolaram", logo: "/clients/indomie.png", logoRatio: 1.52 },
  { slug: "tolaram", name: "Tolaram Africa", group: "tolaram", company: true, logo: "/clients/tolaram.png", logoRatio: 4.77 },
  { slug: "guinness", name: "Guinness", group: "tolaram", logo: "/clients/guinness.png", logoRatio: 1.19 },
  { slug: "malta-guinness", name: "Malta Guinness", group: "tolaram", logo: "/clients/malta-guinness.png", logoRatio: 1.12 },
  { slug: "chi", name: "CHI Limited", group: "chi", company: true, logo: "/clients/chi.png", logoRatio: 1.12 },
  { slug: "checkers", name: "Checkers Custard", group: "tolaram", logo: "/clients/checkers.png", logoRatio: 1.32 },
  { slug: "kelloggs", name: "Kellogg's", group: "tolaram", logo: "/clients/kelloggs.png", logoRatio: 2.78 },
  { slug: "lush-hair", name: "LUSH Hair", group: "tolaram", logo: "/clients/lush-hair.png", logoRatio: 1.00 },
  { slug: "munch-it", name: "Munch It", group: "tolaram", logo: "/clients/munch-it.png", logoRatio: 2.51 },
  { slug: "mewe", name: "MeWe Electronics", group: null, logo: "/clients/mewe.png", logoRatio: 4.73 },
  { slug: "hypo", name: "Hypo", group: "tolaram", logo: "/clients/hypo.png", logoRatio: 1.41 },
  { slug: "sweet-nutrition", name: "Sweet Nutrition", group: "sweet-nutrition", company: true, logo: "/clients/sweet-nutrition.png", logoRatio: 2.54 },
  { slug: "euro-mega-atlantic", name: "Euro Mega Atlantic", group: "euro-mega", company: true, logo: "/clients/euro-mega-atlantic.png", logoRatio: 3.71 },
  { slug: "addme", name: "Addme", group: "tolaram", logo: "/clients/addme.png", logoRatio: 4.44 },
  { slug: "minimie", name: "Minimie", group: "tolaram", logo: "/clients/minimie.png", logoRatio: 2.81 },
  { slug: "power-oil", name: "Power Oil", group: "tolaram", logo: "/clients/power-oil.png", logoRatio: 1.39 },
  { slug: "power-pasta", name: "Power Pasta", group: "tolaram", logo: "/clients/power-pasta.png", logoRatio: 1.03 },
  { slug: "colgate", name: "Colgate", group: "tolaram", logo: "/clients/colgate.png", logoRatio: 2.04 },
  { slug: "arla-dano", name: "Arla Dano", group: "tolaram", logo: "/clients/arla-dano.png", logoRatio: 1.27 },
  { slug: "terra", name: "Terra", group: "tgi", logo: "/clients/terra.png", logoRatio: 1.52 },
  { slug: "tgi", name: "TGI Group", group: "tgi", company: true, logo: "/clients/tgi.png", logoRatio: 2.27 },
  { slug: "dufil", name: "Dufil Prima Foods", group: "tolaram", logo: "/clients/dufil.png", logoRatio: 1.81 },
  { slug: "pure", name: "Pure", group: "tolaram", logo: "/clients/pure.png", logoRatio: 1.56 },
  { slug: "mr-chef", name: "Mr. Chef Seasoning", group: "sweet-nutrition", logo: "/clients/mr-chef.png", logoRatio: 1.50 },
  { slug: "hero-hunter", name: "Hero Hunter", group: "tolaram", logo: "/clients/hero-hunter.png", logoRatio: 1.00 },
  // Brands without a logo file yet (the wall shows the name until one arrives).
  { slug: "big-bull", name: "Big Bull Rice", group: "tgi", logo: null },
  { slug: "hollandia", name: "Hollandia Yoghurt", group: "chi", logo: null },
  { slug: "chivita-active", name: "Chivita Active", group: "chi", logo: null },
  { slug: "chivita-100", name: "Chivita 100%", group: "chi", logo: null },
  { slug: "chi-iced-tea", name: "Chi Iced Tea", group: "chi", logo: null },
  { slug: "capri-sun", name: "Capri Sun", group: "chi", logo: null },
  { slug: "mamas-pride", name: "Mama's Pride", group: "sweet-nutrition", logo: null },
  { slug: "so-klin", name: "So Klin", group: "euro-mega", logo: null },
  { slug: "supreme-noodles", name: "Supreme Noodles", group: "euro-mega", logo: null },
  { slug: "top-cafe", name: "Top Café", group: "euro-mega", logo: null },
];

// Parent companies, in the order they appear on /clients. `brand` is the
// company's own entry above (its logo heads the group).
export const groups = [
  { slug: "tolaram", name: "Tolaram", brand: "tolaram" },
  { slug: "chi", name: "CHI Limited", brand: "chi" },
  { slug: "tgi", name: "TGI Group", brand: "tgi" },
  { slug: "euro-mega", name: "Euro Mega Atlantic", brand: "euro-mega-atlantic" },
  { slug: "sweet-nutrition", name: "Sweet Nutrition", brand: "sweet-nutrition" },
];

// Famous consumer brands for the home page wall (no parent companies, no repeats).
export const homeBrands = ["indomie", "guinness", "malta-guinness", "terra", "checkers", "kelloggs", "colgate", "power-oil", "addme", "munch-it"];


export const projects = [
  {
    slug: "munch-it-basketball-court",
    title: "Munch It Basketball Court",
    brand: "munch-it",
    category: "events-activations",
    scale: "flagship",
    featured: true,
    summary: "A full painted court in Munch It colours, with the brand mark at centre court, laid by our crew on site.",
    images: [
      "/work/munch-it-basketball-court/court-wide.jpg",
      "/work/munch-it-basketball-court/court-long-view.jpg",
      "/work/munch-it-basketball-court/court-centre.jpg",
      "/work/munch-it-basketball-court/court-sunset.jpg",
    ],
  },
  {
    slug: "lush-hair-market-activation",
    title: "LUSH Hair Market Activation",
    brand: "lush-hair",
    category: "events-activations",
    scale: "rollout",
    featured: true,
    summary: "Branded arches, tents, banners and photo moments built for customer interaction at market activations.",
    images: [
      "/work/lush-hair-market-activation/activation-wide.jpg",
      "/work/lush-hair-market-activation/activation-arch.jpg",
    ],
  },
  {
    slug: "mewe-showroom",
    title: "MeWe Electronics Showroom",
    brand: "mewe",
    category: "interiors-retail",
    scale: "flagship",
    featured: true,
    summary: "Illuminated fascia, feature walls and reception joinery that turn a showroom into the brand.",
    images: [],
  },
  {
    slug: "checkers-custard-fleet",
    title: "Checkers Custard Fleet",
    brand: "checkers",
    category: "vehicle-branding",
    scale: "rollout",
    featured: true,
    summary: "Full van wraps that keep the brand moving through the city.",
    images: [],
  },
  {
    slug: "indomie-event-backdrops",
    title: "Indomie Event Backdrops",
    brand: "indomie",
    category: "events-activations",
    scale: "rollout",
    featured: true,
    summary: "Large-format event backdrops and on-ground branding for Indomie activations.",
    images: [],
  },
  {
    slug: "lush-hair-building-wrap",
    title: "LUSH Hair Building Wrap",
    brand: "lush-hair",
    category: "wall-branding",
    scale: "flagship",
    featured: true,
    summary: "A multi-storey building wrap that makes the brand a landmark in the neighbourhood.",
    images: [],
  },
  {
    slug: "indomie-truck",
    title: "Indomie Truck Branding",
    brand: "indomie",
    category: "vehicle-branding",
    scale: "standard",
    summary: "Box-body truck branding for distribution.",
    images: [],
  },
  {
    slug: "kelloggs-truck",
    title: "Kellogg's Truck Branding",
    brand: "kelloggs",
    category: "vehicle-branding",
    scale: "standard",
    summary: "Full-side truck livery for Kellogg's distribution.",
    images: [],
  },
  {
    slug: "lush-hair-van",
    title: "LUSH Hair Van Wrap",
    brand: "lush-hair",
    category: "vehicle-branding",
    scale: "standard",
    summary: "A full van wrap carrying the LUSH Hair campaign.",
    images: [],
  },
  {
    slug: "checkers-wall",
    title: "Checkers Custard Wall",
    brand: "checkers",
    category: "wall-branding",
    scale: "standard",
    summary: "Painted wall branding for Checkers Custard.",
    images: [],
  },
  {
    slug: "hypo-walls",
    title: "Hypo Wall Branding",
    brand: "hypo",
    category: "wall-branding",
    scale: "rollout",
    summary: "Painted outdoor walls for Hypo toilet cleaner.",
    images: [],
  },
  {
    slug: "mewe-signage",
    title: "MeWe Illuminated Signage",
    brand: "mewe",
    category: "signage",
    scale: "standard",
    summary: "Illuminated fascia lettering for MeWe Electronics.",
    images: [],
  },
  {
    slug: "chivita-retail-counter",
    title: "Chivita Retail Counter",
    brand: "chi",
    category: "interiors-retail",
    scale: "standard",
    summary: "In-store counter and wall branding for Chivita.",
    images: [],
  },
  {
    slug: "addme-culinary-summit",
    title: "Addme Culinary Summit",
    brand: "addme",
    category: "events-activations",
    scale: "flagship",
    summary: "A complete event branding system for the 2026 Addme Culinary Summit at the Abuja Arts & Crafts Village: display environments, awards, stage, print collateral and on-ground moments.",
    images: [
      "/work/addme-culinary-summit/addme-booth.jpg",
      "/work/addme-culinary-summit/booth-wide.jpg",
      "/work/addme-culinary-summit/banners.jpg",
      "/work/addme-culinary-summit/summit-sign.jpg",
      "/work/addme-culinary-summit/winner-cheque.jpg",
    ],
  },
  {
    slug: "malta-guinness-eddinho-depot",
    title: "Malta Guinness Depot, Abuja",
    brand: "malta-guinness",
    category: "wall-branding",
    scale: "flagship",
    summary: "Full exterior repaint and brand dressing of Eddinho's Abuja warehouse for Malta Guinness: brand colours, logo walls, campaign graphics, hand-painted signage and the branded perimeter fence.",
    images: [
      "/work/malta-guinness-eddinho-depot/depot-front.jpg",
      "/work/malta-guinness-eddinho-depot/warehouse-sign.jpg",
      "/work/malta-guinness-eddinho-depot/fence-wall.jpg",
      "/work/malta-guinness-eddinho-depot/yard-wall.jpg",
      "/work/malta-guinness-eddinho-depot/gate-fence.jpg",
    ],
  },
  {
    slug: "lush-hair-karu-market-signage",
    title: "LUSH Hair Karu Market Signage",
    brand: "lush-hair",
    category: "signage",
    scale: "rollout",
    summary: "A run of LUSH Hair shopfront sign boards across Karu Market, Abuja: printed, framed and installed above each shop to carry the Twin Pack, 4-in-1 Relaxer Kit and Be Chic, Be Beautiful, Be Confident campaign.",
    images: [
      "/work/lush-hair-karu-market-signage/karu-shopfronts-1.jpg",
      "/work/lush-hair-karu-market-signage/karu-shopfronts-2.jpg",
    ],
  },
  {
    slug: "colgate-in-store-shelf-branding",
    title: "Colgate In-Store Shelf Branding",
    brand: "colgate",
    category: "interiors-retail",
    scale: "standard",
    summary: "Branded oral-care gondola for Colgate's \"Yanga With Your Smile\" campaign: backlit header lightboxes, branded shelf strips and a full-width kick plate, built to make the range stand out in-store.",
    images: [
      "/work/colgate-in-store-shelf-branding/shelf-wide.jpg",
      "/work/colgate-in-store-shelf-branding/shelf-colgate.jpg",
    ],
  },
  {
    slug: "checkers-market-billboards",
    title: "Checkers Market Billboards",
    brand: "checkers",
    category: "signage",
    scale: "standard",
    summary: "Rooftop billboards for Checkers ChocoTee 3-in-1 and Checkers Custard (\"Enjoy the Rich & Creamy Custard\"), placed high above a busy open market so the brand stays in view of every shopper.",
    images: [
      "/work/checkers-market-billboards/chocotee.jpg",
      "/work/checkers-market-billboards/custard.jpg",
    ],
  },
  {
    slug: "indomie-campus-nasarawa-polytechnic",
    title: "Indomie Campus Branding, Nasarawa State Polytechnic",
    brand: "indomie",
    category: "wall-branding",
    scale: "standard",
    summary: "Indomie Hungryman \"Campus Gist Tastes Better\" activation at Nasarawa State Polytechnic: student shelters repainted in Indomie red with hand-painted murals, Indomie logos and packs, roof fascia banners and campus lettering.",
    images: [
      "/work/indomie-campus-nasarawa-polytechnic/shelter-wide.jpg",
      "/work/indomie-campus-nasarawa-polytechnic/mural-cooking.jpg",
      "/work/indomie-campus-nasarawa-polytechnic/mural-study.jpg",
      "/work/indomie-campus-nasarawa-polytechnic/shelter-roadside.jpg",
    ],
  },
  {
    slug: "hero-hunter-jos-wall-banners",
    title: "Hero Hunter Wall Banners, Jos",
    brand: "hero-hunter",
    category: "signage",
    scale: "rollout",
    summary: "Large-format \"Save Fuel, Save Money\" wall banners for the Hero Hunter 100cc motorcycle, printed, framed and mounted high on building gables along busy Jos roads, in both the red Spoke and black Alloy designs.",
    images: [
      "/work/hero-hunter-jos-wall-banners/red-banner.jpg",
      "/work/hero-hunter-jos-wall-banners/black-banner.jpg",
    ],
  },
  {
    slug: "terra-national-advertising-conference-2026",
    title: "Terra Booth, National Advertising Conference 2026",
    brand: "terra",
    category: "events-activations",
    scale: "standard",
    summary: "Exhibition booth for Terra seasoning at the 2026 National Advertising Conference in Abuja: \"Unwrap Joy. Unleash Taste\" fascia and wall panels, branded sampling counter and product header, plus the roll-up banner and rice display for Big Bull Gold, a sister TGI Group brand.",
    images: [
      "/work/terra-national-advertising-conference-2026/booth-clean.jpg",
      "/work/terra-national-advertising-conference-2026/booth-wide.jpg",
      "/work/terra-national-advertising-conference-2026/booth-team.jpg",
    ],
  },
  {
    slug: "indomie-kubwa-warehouse",
    title: "Indomie Warehouse Branding, Kubwa",
    brand: "indomie",
    category: "wall-branding",
    scale: "flagship",
    summary: "Full exterior branding of a two-storey Indomie distribution warehouse in Kubwa, Abuja: the front repainted in Indomie red with hand-painted family and noodle-bowl murals, giant packs and \"Show Some Love\" lettering, and the side wall in green for the Onion Chicken Flavor launch.",
    images: [
      "/work/indomie-kubwa-warehouse/front.jpg",
      "/work/indomie-kubwa-warehouse/corner.jpg",
      "/work/indomie-kubwa-warehouse/green-side.jpg",
    ],
  },
  {
    slug: "colgate-keke-branding-karu",
    title: "Colgate Keke Branding, Karu",
    brand: "colgate",
    category: "vehicle-branding",
    scale: "rollout",
    summary: "Rear-canopy branding on a fleet of keke (tricycle taxis) in Karu, Nasarawa, carrying Colgate's \"Yanga With Your Smile\" campaign and Maximum Cavity Protection pack through the busiest market roads.",
    images: [
      "/work/colgate-keke-branding-karu/keke-2.jpg",
      "/work/colgate-keke-branding-karu/keke-1.jpg",
    ],
  },
  {
    slug: "indomie-utako-market-gates",
    title: "Indomie Market Gate Branding, Utako",
    brand: "indomie",
    category: "signage",
    scale: "rollout",
    summary: "Indomie's \"Show Some Love to Utako Market\" campaign across the entrance gates of Utako Market, Abuja: large printed gate banners, painted Indomie logo panels and noodle-bowl art on the beams, and \"Show Some Love\" lettering on every pillar.",
    images: [
      "/work/indomie-utako-market-gates/gate-close.jpg",
      "/work/indomie-utako-market-gates/gate-street.jpg",
      "/work/indomie-utako-market-gates/gate-front.jpg",
      "/work/indomie-utako-market-gates/gate-wide.jpg",
    ],
  },
  {
    slug: "checkers-custard-karu-market",
    title: "Checkers Custard Market Branding, Karu",
    brand: "checkers",
    category: "signage",
    scale: "rollout",
    summary: "Checkers Custard's \"Checkers Na My New Comfort!\" campaign across Karu Market: a fully wrapped rooftop water tower visible from every lane, plus the market's entrance gate banner.",
    images: [
      "/work/checkers-custard-karu-market/tower-close.jpg",
      "/work/checkers-custard-karu-market/gate-banner.jpg",
      "/work/checkers-custard-karu-market/tower-front.jpg",
      "/work/checkers-custard-karu-market/tower-wide.jpg",
      "/work/checkers-custard-karu-market/gate-street.jpg",
    ],
  },
  {
    slug: "guinness-novare-central-fascia",
    title: "Guinness Nigeria Fascia Sign, Novare Central Abuja",
    brand: "guinness",
    category: "signage",
    scale: "standard",
    summary: "Illuminated rooftop fascia for Guinness Nigeria, A Tolaram Company, at Novare Central mall, Abuja. A&G built the whole sign: the built-up gold harp and white Guinness lettering on black, plus the red-lit Tolaram panel, glowing at night above the SPAR plaza.",
    images: [
      "/work/guinness-novare-central-fascia/sign-day.jpg",
      "/work/guinness-novare-central-fascia/sign-night.jpg",
      "/work/guinness-novare-central-fascia/plaza-front.jpg",
      "/work/guinness-novare-central-fascia/mall-night.jpg",
      "/work/guinness-novare-central-fascia/mall-day.jpg",
    ],
  },
  {
    slug: "colgate-plan-aid-academy-jos",
    title: "Colgate Building Branding, Plan Aid Academy Jos",
    brand: "colgate",
    category: "wall-branding",
    scale: "flagship",
    location: "Bauchi Road, Jos North, Plateau State",
    summary: "A four-storey school building on Bauchi Road, Jos, wrapped end to end in Colgate red: painted façades, \"Kariya Mafi Girma Daga Rami\" lettering on every level, and Colgate Maximum Cavity Protection panels along each balcony.",
    images: [
      "/work/colgate-plan-aid-academy-jos/building-low-angle.jpg",
      "/work/colgate-plan-aid-academy-jos/building-corner.jpg",
      "/work/colgate-plan-aid-academy-jos/corner-close.jpg",
      "/work/colgate-plan-aid-academy-jos/front-view.jpg",
    ],
    videos: [
      { src: "/work/colgate-plan-aid-academy-jos/corner-pan.mp4", poster: "/work/colgate-plan-aid-academy-jos/corner-pan-poster.jpg", label: "Corner walk-by" },
      { src: "/work/colgate-plan-aid-academy-jos/front-pan.mp4", poster: "/work/colgate-plan-aid-academy-jos/front-pan-poster.jpg", label: "Front pan" },
    ],
  },
];

// ---- helpers --------------------------------------------------------------
export const getCategory = (slug) => categories.find((c) => c.slug === slug);
export const brandsIn = (group) => brands.filter((b) => b.group === group);
export const getBrand = (slug) => brands.find((b) => b.slug === slug);
export const getScale = (slug) => scales.find((s) => s.slug === slug);
export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const projectsIn = (category) => projects.filter((p) => p.category === category);
export const projectsFor = (brand) => projects.filter((p) => p.brand === brand);
export const featuredProjects = () => projects.filter((p) => p.featured);
export const coverOf = (project) => project.cover ?? project.images[0] ?? null;
