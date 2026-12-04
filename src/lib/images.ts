import type { StaticImageData } from "next/image";

import heroSunsetPool from "../../public/images/hero-finca-pool.jpg";
import suiteGarden from "../../public/images/suite-garden.jpg";
import suiteSol from "../../public/images/suite-sol.jpg";
import philosophyArchway from "../../public/images/philosophy-archway.jpg";
import diningTerraceTable from "../../public/images/dining-terrace-table.jpg";
import diningPlate from "../../public/images/dining-plate.jpg";
import locationCove from "../../public/images/location-cove.jpg";
import suiteTerrace from "../../public/images/suite-terrace.jpg";
import suiteTerraceFacade from "../../public/images/suite-terrace-facade.jpg";
import houseAerial from "../../public/images/house-aerial.jpg";
import experienceBay from "../../public/images/experience-bay.jpg";
import amenityRooftop from "../../public/images/amenity-rooftop.jpg";
import amenityPool from "../../public/images/amenity-pool.jpg";
import amenitySpa from "../../public/images/amenity-spa.jpg";

/**
 * Central image manifest — every photograph on the site is referenced here.
 *
 * Every file lives in `public/images/` under the filename listed in
 * `design/PHOTOGRAPHY.md`, so final photography can be dropped in place
 * (dimensions are read at build time; frames set the crop). Some are interim
 * crops from the Figma exports or the hero photograph.
 *
 * Entries without `src` render a tonal placeholder (ui/ImagePlaceholder) and
 * document the photograph still required.
 */
export type SiteImage = {
  alt: string;
  src?: StaticImageData;
  required?: { file: string; brief: string; size: string };
};

/** An image that is guaranteed to exist — required for galleries. */
export type PhotoImage = SiteImage & { src: StaticImageData; caption?: string };

export const images = {
  hero: {
    alt: "Casa Sol's limestone finca and infinity pool above a Mallorcan bay at sunset",
    src: heroSunsetPool,
  },
  experienceBay: {
    alt: "The infinity pool's edge, palms and sailing boats in the bay at sunset",
    src: experienceBay,
  },
  amenityRooftop: {
    alt: "The sun setting over the sea beyond a glass-edged terrace and palm trees",
    src: amenityRooftop,
  },
  amenityPool: {
    alt: "Guests on loungers beside the long infinity pool, the village and bay beyond",
    src: amenityPool,
  },
  amenitySpa: {
    alt: "The spa's indoor pool beneath arched steel windows, linen loungers lined along the limestone floor",
    src: amenitySpa,
  },
  philosophy: {
    alt: "A weathered limestone archway opening onto an olive tree in a sunlit courtyard",
    src: philosophyArchway,
  },
  diningTable: {
    alt: "A long linen-covered table set for lunch beneath an olive tree, mountains beyond",
    src: diningTerraceTable,
  },
  diningPlate: {
    alt: "Grilled apricots with burrata and basil on a stoneware plate, with a glass of white wine",
    src: diningPlate,
  },
  location: {
    alt: "A turquoise cove beneath pine-covered cliffs on Mallorca's northwest coast",
    src: locationCove,
  },
  suiteGarden: {
    alt: "A linen-dressed bed facing open glass doors, a shaded terrace and the sea beyond",
    src: suiteGarden,
  },
  suiteSol: {
    alt: "A softly lit white bedroom with timber beams, sheer curtains and a wool throw",
    src: suiteSol,
  },
  suiteTerrace: {
    alt: "A whitewashed bedroom seen through a plaster arch: linen bed, timber beams and a double vanity beyond",
    src: suiteTerrace,
  },
  suiteTerraceFacade: {
    alt: "The shuttered limestone façade of the terrace suites above the pool loungers",
    src: suiteTerraceFacade,
  },
  houseAerial: {
    alt: "The finca from above at sunset: limestone house, olive-tree terraces and the pool, mountains beyond",
    src: houseAerial,
  },
} satisfies Record<string, SiteImage>;

/** Images used by the Experience gallery. */
export const experienceGallery: PhotoImage[] = [
  { ...images.hero, caption: "The house and infinity pool at golden hour" },
  { ...images.houseAerial, caption: "The finca and its olive terraces at sundown" },
  { ...images.amenityPool, caption: "The pool terrace" },
  { ...images.amenityRooftop, caption: "Sundowners on the upper terrace" },
  { ...images.amenitySpa, caption: "The spa pool, beneath the arches" },
  { ...images.location, caption: "A hidden cove nearby" },
];

export const diningGallery: PhotoImage[] = [
  { ...images.diningTable, caption: "Lunch beneath the olive tree" },
  { ...images.diningPlate, caption: "Burrata, grilled apricots and basil" },
  { ...images.amenityRooftop, caption: "The rooftop bar at sundown" },
  { ...images.experienceBay, caption: "Dinner with a view of the bay" },
];
