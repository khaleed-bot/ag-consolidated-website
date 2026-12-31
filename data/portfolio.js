// ---------------------------------------------------------------------------
// A&G PORTFOLIO — the single source of truth for every job on the site.
//
// To add a project: copy one block in `projects`, give it a unique `slug`,
// pick a `category` and `brand` from the lists below, and list its photos in
// `images` (files go in /public/work/<slug>/). Leave `images` empty until the
// professionally edited photos are ready: the job stays hidden until then.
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
    title: "Wall & Building Branding",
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
    title: "Interiors & Showrooms",
    short: "Showrooms, offices and retail counters.",
    blurb:
      "Showrooms, receptions, offices and retail counters branded so the space itself says the brand's name.",
  },
  {
    slug: "supermarket-branding",
    title: "Supermarket Branding",
    short: "Shelves, gondolas, beams and in-store displays.",
    blurb:
      "Branded shelves, gondola ends, ceiling beams and in-store displays that win the brand the best spot in the aisle.",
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
  { slug: "indomie", name: "Indomie", group: "dufil", logo: "/clients/indomie.png", logoRatio: 1.52 },
  { slug: "guinness", name: "Guinness", group: "guinness-nigeria", logo: "/clients/guinness.png", logoRatio: 1.19 },
  { slug: "malta-guinness", name: "Malta Guinness", group: "guinness-nigeria", logo: "/clients/malta-guinness.png", logoRatio: 1.12 },
  { slug: "chi", name: "CHI Limited", group: "chi", company: true, logo: "/clients/chi.png", logoRatio: 1.12 },
  { slug: "checkers", name: "Checkers Custard", group: null, logo: "/clients/checkers.png", logoRatio: 1.32 },
  { slug: "kelloggs", name: "Kellogg's", group: "kelloggs", logo: "/clients/kelloggs.png", logoRatio: 2.78 },
  { slug: "lush-hair", name: "LUSH Hair", group: null, logo: "/clients/lush-hair.png", logoRatio: 1.00 },
  { slug: "munch-it", name: "Munch It", group: "kelloggs", logo: "/clients/munch-it.png", logoRatio: 2.51 },
  { slug: "mewe", name: "MeWe Electronics", group: null, logo: "/clients/mewe.png", logoRatio: 4.73 },
  { slug: "hypo", name: "Hypo", group: "home-care", logo: "/clients/hypo.png", logoRatio: 1.41 },
  { slug: "sweet-nutrition", name: "Sweet Nutrition", group: "sweet-nutrition", company: true, logo: "/clients/sweet-nutrition.png", logoRatio: 2.54 },
  { slug: "euro-mega-atlantic", name: "Euro Mega Atlantic", group: "euro-mega", company: true, logo: "/clients/euro-mega-atlantic.png", logoRatio: 3.71 },
  { slug: "addme", name: "Addme", group: null, logo: "/clients/addme.png", logoRatio: 4.44 },
  { slug: "minimie", name: "Minimie", group: "dufil", logo: "/clients/minimie.png", logoRatio: 2.81 },
  { slug: "power-oil", name: "Power Oil", group: "dufil", logo: "/clients/power-oil.png", logoRatio: 1.39 },
  { slug: "power-pasta", name: "Power Pasta", group: "dufil", logo: "/clients/power-pasta.png", logoRatio: 1.03 },
  { slug: "colgate", name: "Colgate", group: "home-care", logo: "/clients/colgate.png", logoRatio: 2.04 },
  // Off the site until there is a Dano job to show. To bring it back, remove the "//":
  // { slug: "arla-dano", name: "Arla Dano", group: null, logo: "/clients/arla-dano.png", logoRatio: 1.27 },
  { slug: "terra", name: "Terra", group: "tgi", logo: "/clients/terra.png", logoRatio: 1.52 },
  { slug: "tgi", name: "TGI Group", group: "tgi", company: true, logo: "/clients/tgi.png", logoRatio: 2.27 },
  { slug: "dufil", name: "Dufil Prima Foods", group: "dufil", company: true, logo: "/clients/dufil.png", logoRatio: 1.81 },
  { slug: "pure", name: "Pure", group: "dufil", logo: "/clients/pure.png", logoRatio: 1.56 },
  { slug: "mr-chef", name: "Mr. Chef Seasoning", group: "sweet-nutrition", logo: "/clients/mr-chef.png", logoRatio: 1.50 },
  { slug: "hero-hunter", name: "Hero Hunter", group: null, logo: "/clients/hero-hunter.png", logoRatio: 1.00 },
  // Brands without a logo file yet (the wall shows the name until one arrives).
  { slug: "big-bull", name: "Big Bull Rice", group: "tgi", logo: null },
  { slug: "hollandia", name: "Hollandia Yoghurt", group: "chi", logo: null },
  { slug: "chivita-active", name: "Chivita Active", group: "chi", logo: null },
  { slug: "chivita-100", name: "Chivita 100%", group: "chi", logo: null },
  { slug: "chi-iced-tea", name: "Chi Iced Tea", group: "chi", logo: null },
  { slug: "capri-sun", name: "Capri Sun", group: "chi", logo: null },
  { slug: "mamas-pride", name: "Mama's Pride", group: "sweet-nutrition", logo: null },
  { slug: "so-klin", name: "So Klin", group: "euro-mega", logo: null },
  { slug: "top-cafe", name: "Top Café", group: "euro-mega", logo: null },
];

// Companies and categories, in the order they appear on /clients. `brand` is the
// company's own entry above (its logo heads the group).
// Leave `brand` out to show the name as text.
export const groups = [
  { slug: "dufil", name: "Dufil Prima Foods", brand: "dufil" },
  { slug: "guinness-nigeria", name: "Guinness Nigeria" },
  { slug: "home-care", name: "Home & Personal Care" },
  { slug: "kelloggs", name: "Kellogg's" },
  { slug: "chi", name: "CHI Limited", brand: "chi" },
  { slug: "tgi", name: "TGI Group", brand: "tgi" },
  { slug: "euro-mega", name: "Euro Mega Atlantic", brand: "euro-mega-atlantic" },
  { slug: "sweet-nutrition", name: "Sweet Nutrition", brand: "sweet-nutrition" },
];

// Famous consumer brands for the home page wall (no parent companies, no repeats).
export const homeBrands = ["indomie", "guinness", "malta-guinness", "terra", "checkers", "kelloggs", "colgate", "power-oil", "addme", "munch-it"];


// Every job, including ones still waiting for photos. The site only shows jobs
// with at least one photo or video (see `projects` under the helpers), so a job
// appears by itself as soon as its photos are listed here.
const allProjects = [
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
    slug: "hypo-world-toilet-day-banner",
    title: "Hypo World Toilet Day Roll-Up Banner",
    brand: "hypo",
    category: "print-souvenirs",
    scale: "standard",
    summary: "Full-colour roll-up banner for Hypo Toilet Cleaner's World Toilet Day campaign, \"Clean Toilet for all\", with the bottle and 65ml sachet, printed and fitted to a retractable aluminium stand.",
    images: [
      "/work/hypo-world-toilet-day-banner/roll-up-banner.jpg",
    ],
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
    slug: "mewe-electronics-display-shelves-abuja",
    title: "MeWe Electronics Display Shelf Branding, Abuja",
    brand: "mewe",
    category: "interiors-retail",
    scale: "standard",
    location: "Abuja",
    summary: "Branded display shelving for MeWe Electronics inside an electronics store in Abuja, April 2025: white shelves with a bold yellow MeWe header and a matching strip along the shelf edge, so the brand stands out on a busy shop floor.",
    images: [
      "/work/mewe-electronics-display-shelves-abuja/shelf-front.jpg",
      "/work/mewe-electronics-display-shelves-abuja/shelf-angle.jpg",
      "/work/mewe-electronics-display-shelves-abuja/shelf-close.jpg",
    ],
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
    featured: true,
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
    featured: true,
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
    category: "supermarket-branding",
    scale: "standard",
    summary: "Branded oral-care gondola for Colgate's \"Yanga With Your Smile\" campaign: backlit header lightboxes, branded shelf strips and a full-width kick plate, built to make the range stand out in-store.",
    images: [
      "/work/colgate-in-store-shelf-branding/shelf-wide.jpg",
      "/work/colgate-in-store-shelf-branding/shelf-colgate.jpg",
    ],
  },
  {
    slug: "kelloggs-reach-your-great-keke",
    title: "Kellogg's \"Reach Your Great\" Keke Branding",
    brand: "kelloggs",
    category: "vehicle-branding",
    scale: "standard",
    summary: "Rear-canopy stickers on kekes (tricycle taxis) for Kellogg's \"Reach Your Great, one breakfast at a time\" campaign, March 2025: full-colour print with the cereal range along the bottom, set at eye level for the traffic behind.",
    images: [
      "/work/kelloggs-reach-your-great-keke/keke-row.jpg",
      "/work/kelloggs-reach-your-great-keke/keke-yellow.jpg",
      "/work/kelloggs-reach-your-great-keke/keke-rear.jpg",
      "/work/kelloggs-reach-your-great-keke/sticker-close.jpg",
    ],
  },
  {
    slug: "power-oil-lite-car-branding",
    title: "Power Oil Lite Car Rear-Window Branding",
    brand: "power-oil",
    category: "vehicle-branding",
    scale: "standard",
    summary: "Rear-window branding for Power Oil Lite on cars, March 2025: the full window covered in Power Oil green and red, with the logo, the bottles and the health benefits facing the traffic behind.",
    images: [
      "/work/power-oil-lite-car-branding/two-cars.jpg",
      "/work/power-oil-lite-car-branding/white-car.jpg",
      "/work/power-oil-lite-car-branding/white-car-window.jpg",
      "/work/power-oil-lite-car-branding/parked-cars.jpg",
      "/work/power-oil-lite-car-branding/mazda-window.jpg",
      "/work/power-oil-lite-car-branding/mazda-rear.jpg",
    ],
  },
  {
    slug: "checkers-custard-wall-jos",
    title: "Checkers Custard Wall Branding, Jos",
    brand: "checkers",
    category: "wall-branding",
    scale: "standard",
    location: "Jos",
    summary: "A long roadside wall in Jos turned Checkers blue, March 2025: the Checkers Custard logo, \"I love Checkers Custard, do you?\", steaming custard bowls and the product jars, repeated along the full length so the message reads from both directions of the road.",
    images: [
      "/work/checkers-custard-wall-jos/wall-corner.jpg",
      "/work/checkers-custard-wall-jos/wall-front.jpg",
      "/work/checkers-custard-wall-jos/wall-street.jpg",
      "/work/checkers-custard-wall-jos/wall-close.jpg",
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
    slug: "hero-hunter-promo-keke-branding",
    title: "Hero Hunter \"Tankful, Pocketful\" Promo Keke Branding",
    brand: "hero-hunter",
    category: "vehicle-branding",
    scale: "standard",
    summary: "Rear-canopy branding on keke (tricycle taxis) for Hero Hunter's \"Tankful, Pocketful\" promo in December 2024, carrying the N15,000 cashback offer, the free call line and the 18-month warranty badge through busy market roads.",
    images: [
      "/work/hero-hunter-promo-keke-branding/promo-keke-market.jpg",
      "/work/hero-hunter-promo-keke-branding/promo-print-close.jpg",
      "/work/hero-hunter-promo-keke-branding/promo-keke-angle.jpg",
      "/work/hero-hunter-promo-keke-branding/promo-keke-straight.jpg",
    ],
  },
  {
    slug: "hero-hunter-kano-rooftop-signs",
    title: "Hero Hunter Rooftop Signs, Kano",
    brand: "hero-hunter",
    category: "signage",
    scale: "standard",
    location: "Kano",
    summary: "Two long rooftop signs wrapping the corner of a two-storey shopping building in Kano, February 2025: the Hunter 125cc along one side and the Hunter 100cc ES with electric start along the other, with motorcycle graphics, the 18-month warranty badge and the genuine spare parts seal.",
    images: [
      "/work/hero-hunter-kano-rooftop-signs/corner-wide.jpg",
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
    slug: "terra-seasoning-cube-walls",
    title: "Terra Seasoning Cube Wall Branding",
    brand: "terra",
    category: "wall-branding",
    scale: "standard",
    summary: "Hand-painted Terra Seasoning Cube walls in Terra red, with the Terra logo, \"Great Taste of Life\" line, painted Beef and Chicken cube packs, Super Saver Pack posters and the \"Unwrap Joy. Unleash Taste\" slogan.",
    images: [
      "/work/terra-seasoning-cube-walls/beef-wall.jpg",
      "/work/terra-seasoning-cube-walls/chicken-wall.jpg",
    ],
  },
  {
    slug: "so-klin-building-kaduna",
    title: "So Klin Building Branding, Kaduna",
    brand: "so-klin",
    category: "wall-branding",
    scale: "flagship",
    location: "Kaduna",
    summary: "A two-storey market building in Kaduna wrapped in So Klin blue on every visible side: giant So Klin lettering, \"Every Grain Works For You\" in bold, the heart of detergent in cupped hands, New & Improved pack panels, and a long branded banner along the balcony.",
    images: [
      "/work/so-klin-building-kaduna/building-corner.jpg",
      "/work/so-klin-building-kaduna/building-side.jpg",
      "/work/so-klin-building-kaduna/side-wall-straight.jpg",
      "/work/so-klin-building-kaduna/building-front.jpg",
      "/work/so-klin-building-kaduna/side-wall-market.jpg",
    ],
  },
  {
    slug: "so-klin-building-gombe",
    title: "So Klin Building Branding, Gombe",
    brand: "so-klin",
    category: "wall-branding",
    scale: "standard",
    location: "Gombe",
    summary: "A two-storey corner shop building in Gombe branded for So Klin, March 2025: deep blue walls, giant So Klin pack panels wrapped around the curved corners, bold yellow lettering, \"2X Cleaning Power\" graphics, and branded banners along the roofline and above the shop doors.",
    images: [
      "/work/so-klin-building-gombe/building-corner.jpg",
    ],
  },
  {
    slug: "kelloggs-painted-walls-abuja",
    title: "Kellogg's Painted Wall Branding, Abuja",
    brand: "kelloggs",
    category: "wall-branding",
    scale: "standard",
    location: "Abuja",
    summary: "Hand-painted Kellogg's wall branding on neighbourhood shops in Abuja, March 2025: solid Kellogg's red with the white Kellogg's script, the Coco Pops splash and bold Corn Flakes lettering, painted side by side or on single walls to suit each shop.",
    images: [
      "/work/kelloggs-painted-walls-abuja/coco-pops-corn-flakes.jpg",
      "/work/kelloggs-painted-walls-abuja/double-wall.jpg",
      "/work/kelloggs-painted-walls-abuja/long-wall.jpg",
      "/work/kelloggs-painted-walls-abuja/corn-flakes.jpg",
      "/work/kelloggs-painted-walls-abuja/corner-shop.jpg",
    ],
  },
  {
    slug: "chivita-supermarket-sahad-stores",
    title: "Chivita Supermarket Branding, Sahad Stores Abuja",
    brand: "chi",
    category: "supermarket-branding",
    scale: "standard",
    location: "Sahad Stores, Abuja",
    summary: "In-store branding for CHI Limited's juice range at Sahad Stores in Abuja: printed beam and pillar wraps for Chivita Active, Chi Exotic, Chivita 100% and Chivita Ice Tea across the drinks aisle, a CHI Limited 40th anniversary wall showing the full product range, plus a Chivita shelf unit with an \"Everyone has a Chivita\" header, shelf-edge strips and a fruit-splash base panel.",
    images: [
      "/work/chivita-supermarket-sahad-stores/ceiling-beams.jpg",
      "/work/chivita-supermarket-sahad-stores/anniversary-wall.jpg",
      "/work/chivita-supermarket-sahad-stores/chivita-shelf.jpg",
    ],
  },
  {
    slug: "colgate-yanga-gondola",
    title: "Colgate \"Yanga With Your Smile\" Gondola Display, Sahad Stores Abuja",
    brand: "colgate",
    category: "supermarket-branding",
    scale: "standard",
    location: "Sahad Stores, Abuja",
    summary: "Gondola end at Sahad Stores, Abuja, for Colgate's \"Yanga With Your Smile\" campaign: tall printed side wings with the #1 oral care brand claim and smiling-child artwork, Colgate shelf strips, a red \"For Zero Cavities and Fresh Breath\" base panel and a branded header.",
    images: [
      "/work/colgate-yanga-gondola/yanga-front.jpg",
      "/work/colgate-yanga-gondola/yanga-gondola.jpg",
      "/work/colgate-yanga-gondola/yanga-close.jpg",
    ],
  },
  {
    slug: "indomie-kubwa-warehouse",
    title: "Indomie Warehouse Branding, Kubwa",
    brand: "indomie",
    category: "wall-branding",
    scale: "flagship",
    featured: true,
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
      "/work/colgate-keke-branding-karu/keke-market.jpg",
      "/work/colgate-keke-branding-karu/keke-fleet.jpg",
      "/work/colgate-keke-branding-karu/keke-close.jpg",
      "/work/colgate-keke-branding-karu/keke-2.jpg",
    ],
  },
  {
    slug: "indomie-onion-chicken-building-gombe",
    title: "Indomie Onion Chicken Building Branding, Gombe",
    brand: "indomie",
    category: "wall-branding",
    scale: "standard",
    location: "Gombe",
    summary: "A three-storey building in Gombe turned Indomie green for the Onion Chicken Flavour, March 2025: Indomie logos, noodle bowls, Onion Chicken packs and lettering repeated across both street-facing sides, easy to spot from well down the road.",
    images: [
      "/work/indomie-onion-chicken-building-gombe/building-wide.jpg",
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
    featured: true,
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
export const projects = allProjects.filter((p) => p.images.length || p.videos?.length);
export const getCategory = (slug) => categories.find((c) => c.slug === slug);
export const brandsIn = (group) => brands.filter((b) => b.group === group);
export const getBrand = (slug) => brands.find((b) => b.slug === slug);
export const getScale = (slug) => scales.find((s) => s.slug === slug);
export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const projectsIn = (category) => projects.filter((p) => p.category === category);
export const projectsFor = (brand) => projects.filter((p) => p.brand === brand);
export const featuredProjects = () => projects.filter((p) => p.featured);
export const coverOf = (project) => project.cover ?? project.images[0] ?? null;
