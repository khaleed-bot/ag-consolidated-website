// Home page hero media.
// - video: a short (15–25 s), muted, professionally graded showreel. Keep the
//   file under ~8 MB (1080p H.264). Set to null to turn the video off.
//   Parked until the CapCut edit is ready: "/media/addme-hero-v3.mp4"
// - slides: job photos that cross-fade behind the headline (used when video is
//   null). Order = play order; the first one loads with the page. `position`
//   picks which part of the photo stays in frame on narrow phone screens.
// - interval: milliseconds each slide stays up.
// - poster: fallback still if slides is empty.
export const hero = {
  video: null,
  interval: 6000,
  // Chosen by the owner on 25 Dec 2026 (sheet numbers 1, 34, 33, 39, 43).
  slides: [
    { src: "/work/addme-culinary-summit/addme-booth.jpg", label: "Addme · Culinary Summit", position: "60% center" },
    { src: "/work/malta-guinness-eddinho-depot/depot-front.jpg", label: "Malta Guinness · Eddinho Depot, Abuja", position: "38% center" },
    { src: "/work/lush-hair-market-activation/activation-wide.jpg", label: "LUSH Hair · Market Activation", position: "50% center" },
    { src: "/work/munch-it-basketball-court/court-centre.jpg", label: "Munch It · Basketball Court", position: "50% center" },
    { src: "/work/terra-national-advertising-conference-2026/booth-clean.jpg", label: "Terra · National Advertising Conference", position: "75% center" },
  ],
  poster: "/work/addme-culinary-summit/addme-booth.jpg",
  posterAlt: "Addme Seasoning activation booth built by A&G",
};
