/*
 * Restaurant menu — illustrative dishes and prices (EUR), for demonstration.
 */

export type Dietary = "V" | "VG" | "GF" | "DF" | "N";

export const DIETARY: Record<Dietary, string> = {
  V: "Vegetarian",
  VG: "Vegan",
  GF: "Gluten-free",
  DF: "Dairy-free",
  N: "Contains nuts",
};

export type MenuItem = {
  name: string;
  description: string;
  price: number;
  /** Optional unit label, e.g. "glass". */
  unit?: string;
  dietary?: Dietary[];
};

export type MenuSection = { title: string; items: MenuItem[] };

export type MenuCategory = {
  id: "breakfast" | "lunch" | "dinner" | "drinks";
  label: string;
  hours: string;
  intro: string;
  sections: MenuSection[];
};

export const menu: MenuCategory[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    hours: "08:00 – 11:00 · The garden",
    intro: "Slow mornings, island bread and fruit from the valley.",
    sections: [
      {
        title: "From the bakery",
        items: [
          { name: "Pa amb oli", description: "Toasted sourdough, ramallet tomato, our olive oil, flaked salt.", price: 9, dietary: ["VG", "DF"] },
          { name: "Ensaïmada", description: "The spiral pastry of Palma, from a family bakery in Sóller.", price: 6, dietary: ["V"] },
          { name: "Coca de trempó", description: "Flatbread with peppers, onion and tomato, served warm.", price: 10, dietary: ["VG", "DF"] },
        ],
      },
      {
        title: "From the kitchen",
        items: [
          { name: "Eggs from the finca", description: "Soft-scrambled, with sobrassada and toasted country bread.", price: 14 },
          { name: "Yogurt, honey & figs", description: "Sheep's-milk yogurt, Sóller honey, roasted figs, almonds.", price: 11, dietary: ["V", "GF", "N"] },
          { name: "Orange juice", description: "Pressed each morning from the valley's oranges.", price: 6, dietary: ["VG", "GF", "DF"] },
        ],
      },
    ],
  },
  {
    id: "lunch",
    label: "Lunch",
    hours: "13:00 – 16:00 · Beneath the olive tree",
    intro: "Long tables, cold wine and plates made to be shared.",
    sections: [
      {
        title: "To share",
        items: [
          { name: "Gazpacho", description: "Cherry tomato, cucumber, sherry vinegar, basil oil.", price: 14, dietary: ["VG", "GF", "DF"] },
          { name: "Burrata & apricots", description: "Grilled apricots, basil, olive oil from the grove.", price: 19, dietary: ["V", "GF"] },
          { name: "Tumbet", description: "Mallorcan layered aubergine, potato and pepper with tomato.", price: 18, dietary: ["VG", "GF", "DF"] },
        ],
      },
      {
        title: "From the grill",
        items: [
          { name: "Red prawns of Sóller", description: "Charcoal-grilled, garlic and parsley.", price: 32, dietary: ["GF", "DF"] },
          { name: "Catch of the day", description: "Whole fish from the port, salsa verde, lemon.", price: 34, dietary: ["GF", "DF"] },
          { name: "Lemon olive-oil cake", description: "With whipped mascarpone and garden thyme.", price: 10, dietary: ["V"] },
        ],
      },
    ],
  },
  {
    id: "dinner",
    label: "Dinner",
    hours: "19:30 – 22:30 · The terrace",
    intro: "A short menu that changes with the market and the light.",
    sections: [
      {
        title: "To begin",
        items: [
          { name: "Raw red prawn", description: "Citrus, fennel and a few drops of saffron oil.", price: 26, dietary: ["GF", "DF"] },
          { name: "Heirloom tomatoes", description: "Ramallet and pink tomatoes, almond, capers from the island.", price: 17, dietary: ["VG", "GF", "N"] },
        ],
      },
      {
        title: "From the sea",
        items: [
          { name: "Arròs negre", description: "Black rice with cuttlefish and saffron aioli.", price: 32, dietary: ["DF"] },
          { name: "Turbot", description: "Roasted on the bone, mussels, saffron butter.", price: 42, dietary: ["GF"] },
        ],
      },
      {
        title: "From the land",
        items: [
          { name: "Porcella", description: "Slow-roasted suckling pig, figs, mustard leaves.", price: 36, dietary: ["GF", "DF"] },
          { name: "Lamb shoulder", description: "Rosemary, chickpeas and preserved lemon.", price: 38, dietary: ["GF", "DF"] },
        ],
      },
      {
        title: "To finish",
        items: [
          { name: "Gató d'ametlla", description: "Mallorcan almond cake, almond ice cream.", price: 12, dietary: ["V", "GF", "N"] },
          { name: "Mahón cheese", description: "Aged cheese from Menorca, quince, walnut bread.", price: 15, dietary: ["V", "N"] },
        ],
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    hours: "17:00 – 00:30 · The rooftop bar",
    intro: "Sundowners with island botanicals and wines from Binissalem.",
    sections: [
      {
        title: "Sundowners",
        items: [
          { name: "Sol Spritz", description: "Palo de Mallorca, blood orange, cava.", price: 16, dietary: ["VG"] },
          { name: "Garden Gimlet", description: "Mallorcan gin, rosemary, lime.", price: 17, dietary: ["VG"] },
          { name: "Hierbas Sour", description: "Island herb liqueur, lemon, aquafaba.", price: 16, dietary: ["VG"] },
        ],
      },
      {
        title: "Wines of the island",
        items: [
          { name: "Mantonegro, Binissalem", description: "Red — dark cherry, wild herbs.", price: 12, unit: "glass", dietary: ["VG"] },
          { name: "Prensal Blanc", description: "White — citrus, saline, fresh.", price: 11, unit: "glass", dietary: ["VG"] },
          { name: "Cava Brut Nature", description: "Sparkling, from the Penedès.", price: 13, unit: "glass", dietary: ["VG"] },
        ],
      },
      {
        title: "Without alcohol",
        items: [
          { name: "Lemon & thyme tonic", description: "Garden lemons, thyme, Mediterranean tonic.", price: 8, dietary: ["VG", "GF", "DF"] },
          { name: "Almond horchata", description: "Cold-pressed Mallorcan almonds, cinnamon.", price: 7, dietary: ["VG", "GF", "DF", "N"] },
        ],
      },
    ],
  },
];
