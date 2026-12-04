import { images, type PhotoImage, type SiteImage } from "./images";

import { SUITE_SLUGS, type SuiteSlug } from "./suite-slugs";

export { SUITE_SLUGS, type SuiteSlug };

export type Suite = {
  slug: SuiteSlug;
  numeral: string;
  /** Upright part of the name, e.g. "The Garden". */
  name: string;
  /** Italic part of the name, e.g. "Suite". */
  accent: string;
  /** One-line positioning used in heroes and metadata. */
  tagline: string;
  /** Two-line editorial headline for the suite page (second line in italic). */
  headline: [string, string];
  /** Short description for cards and booking. */
  summary: string;
  /** Editorial paragraphs for the suite page. */
  story: string[];
  specs: {
    size: number; // m²
    bed: string;
    view: string;
    bathroom: string;
    setting: string;
  };
  capacity: {
    adults: number;
    children: number;
    /** Maximum total guests. */
    guests: number;
    note: string;
  };
  amenities: string[];
  /** Base nightly rate in EUR (low season, weekday) — illustrative. */
  rate: number;
  /** Three short facts shown on cards. */
  highlights: string[];
  image: SiteImage;
  gallery: PhotoImage[];
};

export const suites: Suite[] = [
  {
    slug: "garden-suite",
    numeral: "I",
    name: "The Garden",
    accent: "Suite",
    tagline: "Oak, linen and a terrace that opens onto the sea.",
    headline: ["Where the garden", "meets the sea."],
    summary:
      "Oak, linen and wide glass doors that open straight onto a shaded terrace and the sea.",
    story: [
      "The Garden Suite sits at the foot of the house, where the terraces fall away towards the water. Glass doors fold back completely, so the bedroom, the terrace and the garden become a single room in summer.",
      "Inside, everything is quiet and tactile: hand-plastered walls, a bed dressed in stonewashed linen, oak floors warm underfoot. Mornings begin with coffee on the terrace and the sound of the sea below.",
    ],
    specs: {
      size: 52,
      bed: "King-size bed, Mallorcan linen",
      view: "Sea and gardens",
      bathroom: "Rain shower, limestone vanity",
      setting: "Ground floor · private terrace",
    },
    capacity: { adults: 2, children: 1, guests: 3, note: "Up to 2 adults and 1 child" },
    amenities: [
      "Private shaded terrace",
      "Rain shower & organic bath products",
      "Nespresso & loose-leaf teas",
      "Complimentary minibar of local produce",
      "Air conditioning & ceiling fan",
      "Daily breakfast in the garden",
      "Beach bag, towels & sun hats",
      "High-speed Wi-Fi",
    ],
    rate: 620,
    highlights: ["52 m²", "Sea-view terrace", "Sleeps 3"],
    image: images.suiteGarden,
    gallery: [
      { ...images.suiteGarden, caption: "The Garden Suite — bedroom and terrace" },
      { ...images.philosophy, caption: "The garden gate" },
      { ...images.amenityPool, caption: "The pool terrace, a few steps away" },
      { ...images.diningPlate, caption: "Breakfast, served in the garden" },
    ],
  },
  {
    slug: "sol-suite",
    numeral: "II",
    name: "The Sol",
    accent: "Suite",
    tagline: "Whitewashed beams, soft light and nothing to do.",
    headline: ["Beneath the", "old beams."],
    summary: "Our quietest corner — whitewashed beams, soft evening light and nothing to do.",
    story: [
      "Tucked beneath the original roof timbers, the Sol Suite is the most private room in the house. Sheer curtains soften the afternoon sun; at dusk, concealed light washes the sculpted wall behind the bed.",
      "It is designed for two and for slowness — deep wool throws, a reading chair by the window, and a bathroom carved from pale Santanyí stone.",
    ],
    specs: {
      size: 64,
      bed: "Super-king bed, wool & linen",
      view: "Olive groves and mountains",
      bathroom: "Freestanding bath, walk-in shower",
      setting: "First floor · beamed ceilings",
    },
    capacity: { adults: 2, children: 0, guests: 2, note: "Adults only · up to 2 guests" },
    amenities: [
      "Original timber beams",
      "Freestanding stone bath",
      "Reading corner with island library",
      "Turndown with Mallorcan sweets",
      "Nespresso & loose-leaf teas",
      "Air conditioning & underfloor heating",
      "Daily breakfast in the garden",
      "High-speed Wi-Fi",
    ],
    rate: 780,
    highlights: ["64 m²", "Beamed ceilings", "Adults only"],
    image: images.suiteSol,
    gallery: [
      { ...images.suiteSol, caption: "The Sol Suite — beneath the original beams" },
      { ...images.experienceBay, caption: "Evening light over the bay" },
      { ...images.diningTable, caption: "Long lunches beneath the olive tree" },
      { ...images.amenitySpa, caption: "The spa pool — a short walk through the garden" },
    ],
  },
  {
    slug: "terrace-suite",
    numeral: "III",
    name: "The Terrace",
    accent: "Suite",
    tagline: "Shuttered windows over the valley and a sun terrace of your own.",
    headline: ["A terrace", "of your own."],
    summary:
      "Shuttered windows over the valley and a sun terrace made for long afternoons.",
    story: [
      "The largest of our suites occupies the corner of the old finca. A wide plaster arch divides the sitting room from the bedroom, where linen curtains soften the light and a double vanity hides behind old shuttered doors.",
      "Outside, green shutters open onto a sun terrace — loungers, parasol and an outdoor table — that is yours alone. Thick limestone walls keep every room cool through the warmest afternoons.",
    ],
    specs: {
      size: 78,
      bed: "King-size bed + sofa bed",
      view: "Valley and mountains",
      bathroom: "Double vanity, rain shower, bath",
      setting: "First floor · private sun terrace",
    },
    capacity: { adults: 3, children: 2, guests: 4, note: "Up to 3 adults, or 2 adults and 2 children" },
    amenities: [
      "Private sun terrace with loungers",
      "Separate sitting room",
      "Sofa bed for a third guest",
      "Double vanity & bath",
      "Complimentary minibar of local produce",
      "Air conditioning & ceiling fans",
      "Daily breakfast on your terrace",
      "High-speed Wi-Fi",
    ],
    rate: 940,
    highlights: ["78 m²", "Valley views", "Sleeps 4"],
    image: images.suiteTerrace,
    gallery: [
      { ...images.suiteTerrace, caption: "The Terrace Suite — bedroom beneath the arch" },
      { ...images.suiteTerraceFacade, caption: "Shutters and the private sun terrace" },
      { ...images.houseAerial, caption: "The finca and its terraces from above" },
      { ...images.amenityRooftop, caption: "Sundown from the upper terrace" },
    ],
  },
];

export const suiteBySlug = (slug: string): Suite | undefined =>
  suites.find((s) => s.slug === slug);

export const suiteTitle = (suite: Suite) => `${suite.name} ${suite.accent}`;
export const suiteHref = (suite: Suite) => `/suites/${suite.slug}`;
