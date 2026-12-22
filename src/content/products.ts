import { bottle, noteImg, scene, type Img } from "./images";

export const families = ["Woody", "Floral", "Oriental", "Fresh", "Gourmand"] as const;
export const genders = ["men", "women", "unisex"] as const;
export const intensities = ["Soft", "Moderate", "Intense"] as const;
export const occasions = ["Everyday", "Office", "Evening", "Wedding & festive"] as const;
export const noteNames = ["Oud", "Amber", "Saffron", "Rose", "Vanilla", "Sandalwood", "Musk", "Citrus"] as const;

export type Family = (typeof families)[number];
export type Gender = (typeof genders)[number];
export type Intensity = (typeof intensities)[number];
export type Occasion = (typeof occasions)[number];
export type NoteName = (typeof noteNames)[number];
export type Stock = "In stock" | "Low stock" | "Sold out";
export type Size = { ml: number; price: number };

export type Product = {
  slug: string;
  name: string;
  gender: Gender;
  collections: ("oud" | "signature")[];
  family: Family;
  short: string;
  description: string;
  top: string[];
  heart: string[];
  base: string[];
  key: NoteName[];
  sizes: Size[];
  images: Img[];
  stock: Stock;
  bestseller: boolean;
  released: string;
  intensity: Intensity;
  occasions: Occasion[];
};

const sizes = (p50: number, p100: number): Size[] => [{ ml: 50, price: p50 }, { ml: 100, price: p100 }];

export const products: Product[] = [
  {
    slug: "oud-nocturne", name: "Oud Nocturne", gender: "unisex", collections: ["oud", "signature"], family: "Oriental",
    short: "Smoked oud and saffron after dark.",
    description: "Our house signature. Saffron opens like a struck match, then a dense accord of oud and rose settles into amber that stays close to the skin long after the evening ends.",
    top: ["Saffron", "Pink pepper"], heart: ["Oud", "Damask rose"], base: ["Amber", "Leather", "Musk"], key: ["Oud", "Saffron", "Amber"],
    sizes: sizes(14500, 22900), images: [bottle.smoke, scene.pour, noteImg.oud], stock: "In stock", bestseller: true, released: "2026-03-10", intensity: "Intense", occasions: ["Evening", "Wedding & festive"],
  },
  {
    slug: "amber-veil", name: "Amber Veil", gender: "women", collections: ["signature"], family: "Oriental",
    short: "Warm amber wrapped in soft vanilla.",
    description: "A golden, skin-warm fragrance. Mandarin brightens the first moments before benzoin, amber and vanilla draw a slow veil over everything.",
    top: ["Mandarin", "Cardamom"], heart: ["Jasmine", "Benzoin"], base: ["Amber", "Vanilla", "Sandalwood"], key: ["Amber", "Vanilla", "Sandalwood"],
    sizes: sizes(11900, 18500), images: [bottle.satin, bottle.droplets, noteImg.amber], stock: "In stock", bestseller: true, released: "2026-01-18", intensity: "Moderate", occasions: ["Evening", "Office"],
  },
  {
    slug: "saffron-atelier", name: "Saffron Atelier", gender: "unisex", collections: ["signature"], family: "Woody",
    short: "Saffron threads over dry cedar.",
    description: "Inspired by a working bench: saffron, raw wood shavings and a trace of suede. Precise, dry and quietly confident.",
    top: ["Saffron", "Bergamot"], heart: ["Cedar", "Suede"], base: ["Sandalwood", "Vetiver"], key: ["Saffron", "Sandalwood", "Citrus"],
    sizes: sizes(12800, 19800), images: [bottle.atelier, scene.hand, noteImg.saffron], stock: "In stock", bestseller: true, released: "2026-06-02", intensity: "Moderate", occasions: ["Office", "Evening"],
  },
  {
    slug: "rose-ember", name: "Rose Ember", gender: "women", collections: [], family: "Floral",
    short: "A red rose held near the fire.",
    description: "Not a polite rose. Lychee and pink pepper lift a deep crimson bloom that burns down to patchouli and warm musk.",
    top: ["Lychee", "Pink pepper"], heart: ["Damask rose", "Peony"], base: ["Patchouli", "Musk"], key: ["Rose", "Musk"],
    sizes: sizes(9800, 15400), images: [bottle.ember, noteImg.rose, scene.filling], stock: "In stock", bestseller: true, released: "2026-08-21", intensity: "Moderate", occasions: ["Evening", "Wedding & festive"],
  },
  {
    slug: "cedar-vow", name: "Cedar Vow", gender: "men", collections: [], family: "Woody",
    short: "Cedar, vetiver and a cool edge of spice.",
    description: "Built like good tailoring: grapefruit at the collar, a straight line of cedar through the middle and smoky vetiver at the hem.",
    top: ["Grapefruit", "Juniper"], heart: ["Cedar", "Nutmeg"], base: ["Vetiver", "Sandalwood", "Musk"], key: ["Sandalwood", "Citrus", "Musk"],
    sizes: sizes(8900, 13900), images: [bottle.dusk, bottle.mirror, noteImg.sandalwood], stock: "In stock", bestseller: true, released: "2025-11-05", intensity: "Moderate", occasions: ["Office", "Everyday"],
  },
  {
    slug: "citrine-hour", name: "Citrine Hour", gender: "unisex", collections: [], family: "Fresh",
    short: "Sunlit citrus on clean skin.",
    description: "Bergamot, orange and green tea for long, hot afternoons, softened by a transparent musk that never turns heavy.",
    top: ["Bergamot", "Sweet orange", "Lemon"], heart: ["Green tea", "Neroli"], base: ["White musk", "Light woods"], key: ["Citrus", "Musk"],
    sizes: sizes(7400, 11600), images: [bottle.citrine, noteImg.citrus, bottle.clear], stock: "In stock", bestseller: false, released: "2026-09-30", intensity: "Soft", occasions: ["Everyday", "Office"],
  },
  {
    slug: "royal-attar", name: "Royal Attar", gender: "unisex", collections: ["oud"], family: "Oriental",
    short: "Concentrated oud oil, worn in drops.",
    description: "An alcohol-free style concentrate in the tradition of attar. A drop at the wrist unfolds into oud, rose and honeyed amber across the whole day.",
    top: ["Saffron"], heart: ["Taif-style rose", "Oud"], base: ["Amber", "Sandalwood"], key: ["Oud", "Rose", "Amber"],
    sizes: [{ ml: 6, price: 6800 }, { ml: 12, price: 11800 }], images: [bottle.attar, noteImg.oud, noteImg.rose], stock: "Low stock", bestseller: false, released: "2026-10-12", intensity: "Intense", occasions: ["Wedding & festive", "Evening"],
  },
  {
    slug: "vanilla-smoke", name: "Vanilla Smoke", gender: "women", collections: [], family: "Gourmand",
    short: "Dark vanilla with a ribbon of smoke.",
    description: "Vanilla pods split over embers, with toasted almond and tonka. Sweet, but with enough shadow to keep it grown-up.",
    top: ["Toasted almond", "Plum"], heart: ["Vanilla", "Incense"], base: ["Tonka bean", "Amber"], key: ["Vanilla", "Amber"],
    sizes: sizes(9400, 14800), images: [bottle.droplets, noteImg.vanilla, bottle.autumn], stock: "In stock", bestseller: true, released: "2026-11-08", intensity: "Moderate", occasions: ["Evening", "Everyday"],
  },
  {
    slug: "black-sandal", name: "Black Sandal", gender: "men", collections: ["oud", "signature"], family: "Woody",
    short: "Sandalwood and oud, polished to a shine.",
    description: "Creamy sandalwood meets a restrained oud, with black pepper and iris adding a cool, formal finish.",
    top: ["Black pepper", "Elemi"], heart: ["Sandalwood", "Iris"], base: ["Oud", "Leather"], key: ["Sandalwood", "Oud"],
    sizes: sizes(13600, 21200), images: [bottle.mirror, bottle.dusk, noteImg.sandalwood], stock: "In stock", bestseller: false, released: "2026-07-14", intensity: "Intense", occasions: ["Evening", "Wedding & festive"],
  },
  {
    slug: "silk-musk", name: "Silk Musk", gender: "women", collections: [], family: "Floral",
    short: "White musk and petals, barely there.",
    description: "The quietest fragrance in the house: pear, iris and a clean musk that reads like freshly pressed silk.",
    top: ["Pear", "Aldehydes"], heart: ["Iris", "White rose"], base: ["Musk", "Cashmere woods"], key: ["Musk", "Rose"],
    sizes: sizes(7900, 12400), images: [bottle.clear, noteImg.musk, bottle.satin], stock: "In stock", bestseller: false, released: "2026-04-25", intensity: "Soft", occasions: ["Everyday", "Office"],
  },
  {
    slug: "monsoon-vetiver", name: "Monsoon Vetiver", gender: "men", collections: [], family: "Fresh",
    short: "Wet earth, lime and green roots.",
    description: "The first rain on warm ground. Lime and mint over a deep vetiver root, finished with mineral musk.",
    top: ["Lime", "Mint"], heart: ["Vetiver", "Geranium"], base: ["Oakmoss accord", "Musk"], key: ["Citrus", "Musk"],
    sizes: sizes(7600, 11900), images: [bottle.foliage, noteImg.citrus, scene.apothecary], stock: "In stock", bestseller: false, released: "2026-08-02", intensity: "Soft", occasions: ["Everyday", "Office"],
  },
  {
    slug: "golden-sillage", name: "Golden Sillage", gender: "women", collections: ["signature"], family: "Gourmand",
    short: "Honey, saffron milk and warm skin.",
    description: "A luminous dessert accord of honey and saffron milk that leaves a generous trail, anchored by vanilla and sandalwood.",
    top: ["Honey", "Saffron"], heart: ["Orange blossom", "Milk accord"], base: ["Vanilla", "Sandalwood"], key: ["Saffron", "Vanilla", "Sandalwood"],
    sizes: sizes(10600, 16700), images: [bottle.trio, noteImg.saffron, bottle.droplets], stock: "Sold out", bestseller: false, released: "2025-12-19", intensity: "Moderate", occasions: ["Wedding & festive", "Evening"],
  },
  {
    slug: "obsidian-leather", name: "Obsidian Leather", gender: "men", collections: ["oud"], family: "Oriental",
    short: "Leather, oud and black amber.",
    description: "Dark and deliberate. Plum and saffron over a saddle-leather heart, with oud and amber that last into the next morning.",
    top: ["Plum", "Saffron"], heart: ["Leather", "Labdanum"], base: ["Oud", "Black amber"], key: ["Oud", "Amber", "Saffron"],
    sizes: sizes(15800, 24500), images: [bottle.noir, scene.pour, noteImg.amber], stock: "In stock", bestseller: true, released: "2026-10-28", intensity: "Intense", occasions: ["Evening", "Wedding & festive"],
  },
  {
    slug: "autumn-resin", name: "Autumn Resin", gender: "unisex", collections: ["oud"], family: "Woody",
    short: "Resins, dry leaves and old libraries.",
    description: "Frankincense and fig leaf over a resinous base of oud and cedar. Contemplative, textured and unhurried.",
    top: ["Fig leaf", "Cinnamon"], heart: ["Frankincense", "Cedar"], base: ["Oud", "Benzoin"], key: ["Oud", "Amber"],
    sizes: sizes(11200, 17600), images: [bottle.autumn, noteImg.amber, scene.rows], stock: "In stock", bestseller: false, released: "2026-11-24", intensity: "Moderate", occasions: ["Evening", "Everyday"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const fromPrice = (p: Product) => p.sizes[0].price;
export const priceOf = (p: Product, ml: number) => p.sizes.find((s) => s.ml === ml)?.price;
export const genderLabel: Record<Gender, string> = { men: "For Him", women: "For Her", unisex: "Unisex" };
export const related = (p: Product) =>
  products
    .filter((x) => x.slug !== p.slug)
    .map((x) => ({ x, s: (x.family === p.family ? 3 : 0) + (x.gender === p.gender ? 1 : 0) + x.key.filter((n) => p.key.includes(n)).length }))
    .sort((a, b) => b.s - a.s)
    .slice(0, 3)
    .map((r) => r.x);
