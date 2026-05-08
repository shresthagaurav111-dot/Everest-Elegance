export interface Product {
  id: number;
  category: "Singing Bowls" | "Pashmina Scarves" | "Thangkas";
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  details: string[];
  price: number;
  priceDisplay: string;
  image: string;
  stock: number;
  rating: number;
  reviewCount: number;
  origin: string;
  material: string;
  care: string;
}

export interface Review {
  name: string;
  location: string;
  date: string;
  rating: number;
  text: string;
}

export const products: Product[] = [
  {
    id: 1,
    category: "Singing Bowls",
    slug: "artisans-voice",
    name: "Artisan's Voice",
    subtitle: "432 Hz Hand-Hammered Himalayan Bowl",
    description:
      "Hand-forged from a sacred seven-metal alloy by master craftsmen in Bhaktapur. Each strike dissolves into sustained resonance that stills the mind and opens the heart. An instrument, a meditation, and a heirloom in one.",
    details: [
      "Seven-metal alloy: gold, silver, mercury, copper, iron, tin, lead",
      "Hand-hammered over three weeks by a single artisan",
      "Tuned to 432 Hz — the frequency of natural harmony",
      "Includes a hand-turned mahogany mallet and silk cushion",
      "Diameter: 18 cm  |  Weight: 680g",
    ],
    price: 485,
    priceDisplay: "$485",
    image: "/images/bowl.png",
    stock: 3,
    rating: 4.9,
    reviewCount: 24,
    origin: "Bhaktapur, Nepal",
    material: "Seven-metal alloy",
    care: "Wipe with a soft dry cloth. Avoid moisture and direct sunlight.",
  },
  {
    id: 2,
    category: "Singing Bowls",
    slug: "sacred-resonance",
    name: "Sacred Resonance",
    subtitle: "Seven-Metal Ceremonial Singing Bowl",
    description:
      "Commissioned from a third-generation artisan lineage, this bowl carries the unbroken tradition of Himalayan sound healing in every curve and tone. Its voice fills a room with a presence that is immediately felt.",
    details: [
      "Ceremonial-grade seven-metal alloy",
      "Hand-engraved with traditional Buddhist mantras",
      "Includes a wooden striker and embroidered brocade cushion",
      "Certificate of authenticity from the Bhaktapur Artisans Guild",
      "Diameter: 22 cm  |  Weight: 920g",
    ],
    price: 720,
    priceDisplay: "$720",
    image: "/images/bowl.png",
    stock: 2,
    rating: 5.0,
    reviewCount: 18,
    origin: "Bhaktapur, Nepal",
    material: "Seven-metal ceremonial alloy",
    care: "Wipe with a soft dry cloth. Avoid moisture and direct sunlight.",
  },
  {
    id: 3,
    category: "Pashmina Scarves",
    slug: "saffron-dream",
    name: "Saffron Dream",
    subtitle: "Pure Pashmina Hand-Woven Wrap",
    description:
      "Spun from the finest underbelly fibres of Changthangi goats at 14,000 feet. Warmth made weightless — softer than a whisper against the skin. Natural saffron tones that deepen beautifully with years of wear.",
    details: [
      "100% Grade A Changthangi Pashmina",
      "Hand-spun and hand-woven by Kashmiri artisans",
      "Natural saffron dye from Kashmiri crocus flowers",
      "Dimensions: 200 cm × 70 cm",
      "Weight: 85g — passes through a finger ring",
    ],
    price: 380,
    priceDisplay: "$380",
    image: "/images/scarf.png",
    stock: 5,
    rating: 4.8,
    reviewCount: 41,
    origin: "Kashmir Valley",
    material: "100% Pure Pashmina (Changthangi)",
    care: "Hand wash in cool water with gentle shampoo. Dry flat. Do not wring.",
  },
  {
    id: 4,
    category: "Pashmina Scarves",
    slug: "midnight-bloom",
    name: "Midnight Bloom",
    subtitle: "Cashmere Ring Shawl — Limited Edition",
    description:
      "A ring shawl so fine it passes through a finger ring. Deep jewel tones, hand-dyed with natural Himalayan indigo and walnut husk pigments. One of twelve pieces made annually — each numbered and signed.",
    details: [
      "100% Ultra-fine Pashmina — 12 micron fibre",
      "Natural indigo and walnut husk dye",
      "Kani weave technique — one metre per day per artisan",
      "Dimensions: 210 cm × 75 cm",
      "Limited edition of 12 pieces worldwide — numbered and signed",
    ],
    price: 520,
    priceDisplay: "$520",
    image: "/images/scarf.png",
    stock: 1,
    rating: 5.0,
    reviewCount: 9,
    origin: "Kashmir Valley",
    material: "100% Ultra-fine Pashmina",
    care: "Dry clean only. Store in the breathable cotton bag provided.",
  },
  {
    id: 5,
    category: "Thangkas",
    slug: "wheel-of-life",
    name: "Wheel of Life",
    subtitle: "Hand-Painted Bhavachakra Thangka",
    description:
      "Rendered in natural mineral pigments on cotton canvas by a Karma Gadri school master over four months of meditative, devoted creation. The Bhavachakra is a map of existence — each detail a teaching in itself.",
    details: [
      "Natural mineral pigments: lapis lazuli, malachite, vermillion",
      "Canvas prepared with rabbit-skin glue and chalk ground",
      "Karma Gadri school of Tibetan thangka painting",
      "Unframed: 60 cm × 80 cm  |  Framed: 72 cm × 96 cm",
      "Certificate of authenticity and full artist biography included",
    ],
    price: 1850,
    priceDisplay: "$1,850",
    image: "/images/thangka.png",
    stock: 1,
    rating: 4.9,
    reviewCount: 7,
    origin: "Kathmandu, Nepal",
    material: "Natural mineral pigments on hand-prepared cotton canvas",
    care: "Keep away from direct sunlight and moisture. Frame behind UV-protective glass.",
  },
  {
    id: 6,
    category: "Thangkas",
    slug: "green-tara",
    name: "Green Tara",
    subtitle: "24k Gold-Illuminated Thangka, Framed",
    description:
      "The embodiment of compassion in motion. Pure gold leaf borders and ornamental details, lapis lazuli blues, mounted in a hand-carved sandalwood and silk brocade frame. A masterwork of sacred Himalayan art.",
    details: [
      "24k gold leaf illumination on all borders and ornaments",
      "Natural lapis lazuli, malachite, and vermillion mineral pigments",
      "Hand-carved sandalwood frame with silk brocade mount",
      "Framed dimensions: 90 cm × 120 cm",
      "Accompanied by a hand-calligraphed prayer scroll",
    ],
    price: 2400,
    priceDisplay: "$2,400",
    image: "/images/thangka.png",
    stock: 1,
    rating: 5.0,
    reviewCount: 5,
    origin: "Kathmandu, Nepal",
    material: "24k gold leaf, mineral pigments on cotton canvas, sandalwood frame",
    care: "Hang away from direct sunlight. Frame behind museum-grade UV-protective glass.",
  },
];

export const reviews: Record<number, Review[]> = {
  1: [
    {
      name: "Margaret L.",
      location: "London, UK",
      date: "March 2025",
      rating: 5,
      text: "This bowl has transformed my meditation practice entirely. The resonance lingers for nearly two minutes. Exquisitely packaged — it arrived as a true gift to oneself.",
    },
    {
      name: "Thomas W.",
      location: "New York, USA",
      date: "February 2025",
      rating: 5,
      text: "I have collected singing bowls for fifteen years. This is among the finest I have ever encountered. The craftsmanship is immediately apparent the moment you hold it.",
    },
    {
      name: "Isabelle M.",
      location: "Paris, France",
      date: "January 2025",
      rating: 5,
      text: "The tone is extraordinary — deep, clear, and impossibly sustained. Customer service was also wonderful; every question answered with patience and genuine knowledge.",
    },
  ],
  2: [
    {
      name: "Sophia R.",
      location: "Zurich, Switzerland",
      date: "April 2025",
      rating: 5,
      text: "A ceremonial-grade bowl that truly deserves the name. The engravings are extraordinarily detailed. I use it in my healing practice and clients notice the difference immediately.",
    },
    {
      name: "Edward C.",
      location: "Sydney, Australia",
      date: "March 2025",
      rating: 5,
      text: "Unparalleled quality. The certificate of authenticity and the artisan's story were a beautiful touch. Worth every penny and more.",
    },
  ],
  3: [
    {
      name: "Claire D.",
      location: "Brussels, Belgium",
      date: "April 2025",
      rating: 5,
      text: "I've tried many pashminas over the years but nothing compares. This is genuinely cloud-soft. The saffron colour is rich and natural — an heirloom piece.",
    },
    {
      name: "Anna K.",
      location: "Vienna, Austria",
      date: "March 2025",
      rating: 5,
      text: "Lighter than silk, warmer than wool. I wore it on a transatlantic flight and it was the best travel decision I made. Simply exquisite.",
    },
    {
      name: "Priya S.",
      location: "Mumbai, India",
      date: "February 2025",
      rating: 4,
      text: "Beautiful quality and lovely colour. Shipping was fast and the packaging superb. A joy to gift or to keep for oneself.",
    },
  ],
  4: [
    {
      name: "Helena B.",
      location: "Stockholm, Sweden",
      date: "April 2025",
      rating: 5,
      text: "This ring shawl is the most beautiful textile object I own. Impossibly fine, yet warm. The indigo is deep and extraordinary. One of twelve in the world — I treasure it.",
    },
    {
      name: "Natasha P.",
      location: "Monaco",
      date: "February 2025",
      rating: 5,
      text: "Extraordinary. Worth the investment. I receive compliments every single time I wear it.",
    },
  ],
  5: [
    {
      name: "Robert M.",
      location: "San Francisco, USA",
      date: "March 2025",
      rating: 5,
      text: "The detail in this Thangka is breathtaking. It commands the room. Shipped in museum-quality packaging. A true collector's piece.",
    },
    {
      name: "Yuki T.",
      location: "Tokyo, Japan",
      date: "February 2025",
      rating: 5,
      text: "I display this in my study and it brings a profound sense of peace to the space. The mineral pigments have a luminosity no reproduction could ever capture.",
    },
  ],
  6: [
    {
      name: "David F.",
      location: "Geneva, Switzerland",
      date: "April 2025",
      rating: 5,
      text: "The gold illumination is simply stunning in person. The sandalwood frame carries a gentle natural fragrance. This is a masterwork of sacred art. Extraordinary.",
    },
  ],
};

export type ProductCategory = "Singing Bowls" | "Pashmina Scarves" | "Thangkas";
export const categories: ProductCategory[] = [
  "Singing Bowls",
  "Pashmina Scarves",
  "Thangkas",
];
