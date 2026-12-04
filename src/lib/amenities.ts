import { images, type SiteImage } from "./images";

export type AmenityAction =
  | { type: "link"; href: string; label: string }
  | {
      type: "detail";
      hours: string;
      highlights: string[];
      cta: { kind: "booking"; label: string } | { kind: "link"; href: string; label: string };
    };

export type Amenity = {
  id: string;
  title: string;
  description: string;
  image: SiteImage;
  action: AmenityAction;
};

/** Ordered as a day at the house: morning swim → spa → sundown → dinner → terrace → your suite. */
export const amenities: Amenity[] = [
  {
    id: "pool",
    title: "Infinity Pool",
    description: "A long, still pool on the terrace edge, gently warmed May to October.",
    image: images.amenityPool,
    action: {
      type: "detail",
      hours: "Daily · 08:00 – 20:00 · heated May to October",
      highlights: [
        "Twenty-five metres, with an infinity edge facing the bay",
        "Loungers, parasols and linen towel service",
        "Light lunches and cold drinks served poolside",
      ],
      cta: { kind: "booking", label: "Plan your stay" },
    },
  },
  {
    id: "spa",
    title: "Spa & Wellness",
    description: "Olive-oil massage, morning yoga and a hammam set into the stone.",
    image: images.amenitySpa,
    action: {
      type: "detail",
      hours: "Daily · 09:00 – 20:00 · by appointment",
      highlights: [
        "Massage with cold-pressed olive oil & rosemary",
        "Sunrise yoga on the upper terrace",
        "Hammam and plunge pool carved into the rock",
      ],
      cta: { kind: "booking", label: "Plan your stay" },
    },
  },
  {
    id: "rooftop-bar",
    title: "Rooftop Bar",
    description: "Sundowners above the bay, with island wines and herb-infused gin.",
    image: images.amenityRooftop,
    action: {
      type: "detail",
      hours: "Daily · 17:00 – 00:30",
      highlights: [
        "Signature cocktails with Mallorcan botanicals",
        "Natural wines from Binissalem by the glass",
        "Small plates from the kitchen until 23:00",
      ],
      cta: { kind: "link", href: "/dining#drinks", label: "View the drinks list" },
    },
  },
  {
    id: "dining",
    title: "Mediterranean Dining",
    description: "Long lunches under the olive tree, menus written by the season.",
    image: images.diningTable,
    action: { type: "link", href: "/dining", label: "See the menus" },
  },
  {
    id: "terraces",
    title: "Private Terraces",
    description: "Sun terraces of your own, for breakfast, siestas and slow evenings.",
    image: images.suiteTerraceFacade,
    action: { type: "link", href: "/suites/terrace-suite", label: "The Terrace Suite" },
  },
  {
    id: "suites",
    title: "Luxury Suites",
    description: "Three suites of linen, limestone and light — each with its own view.",
    image: images.suiteSol,
    action: { type: "link", href: "/#suites", label: "Explore the suites" },
  },
];
