/**
 * All copy and data for the iCreate Studios site lives here, so the brand can
 * update details without touching components.
 */

export const site = {
  name: "iCreate Studios",
  short: "iCreate",
  handle: "icreat8e",
  url: "https://icreat8studio.vercel.app",
  tagline: "Clothing brand manufacturer",
  phone: "+234 903 788 5984",
  whatsapp: "2349037885984",
  instagram: "https://instagram.com/icreat8e",
  address: {
    line1: "91 Ibidun Street",
    line2: "Ojuelegba, Lagos",
    country: "Nigeria",
    maps: "https://www.google.com/maps/search/?api=1&query=91+Ibidun+Street+Ojuelegba+Lagos+Nigeria",
  },
};

/** Opens a WhatsApp chat with the studio, with a message already typed. */
export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Design vault", href: "#vault" },
  { label: "Process", href: "#process" },
  { label: "Studio", href: "#studio" },
];

/** Section index: every section is a "lot" on the production docket. */
export const lots = {
  services: { no: "01", name: "What we make happen" },
  mockup: { no: "02", name: "Mockup first" },
  vault: { no: "03", name: "The design vault" },
  process: { no: "04", name: "How it gets made" },
  proof: { no: "05", name: "We made it" },
  studio: { no: "06", name: "The studio" },
  start: { no: "07", name: "Start your brand" },
} as const;
export const LOT_TOTAL = "07";

export const services = [
  {
    no: "01",
    title: "Clothing production",
    body: "Cut-and-sew manufacturing for tees, hoodies, sets, shorts and headwear. Run it local in Lagos, or scale it on our lines in China.",
    spec: "Nigeria & China",
  },
  {
    no: "02",
    title: "Brand development",
    body: "From a name and a feeling to a full brand: logo, labels, packaging and the look your first drop will be remembered by.",
    spec: "Identity · Labels · Packs",
  },
  {
    no: "03",
    title: "Brand strategy",
    body: "What to drop first, who it is for and how to price it. We have watched 100+ brands launch, so we can tell you what sells.",
    spec: "Range · Pricing · Launch",
  },
  {
    no: "04",
    title: "Mockup design",
    body: "Photo-real 3D mockups of your pieces before a single metre of fabric is cut, from your reference or from scratch.",
    spec: "Front · Back · Detail",
  },
  {
    no: "05",
    title: "Embellishment",
    body: "Prints, embroidery and custom trims, so the details carry your name and not a stock template.",
    spec: "Print · Embroidery · Trims",
  },
  {
    no: "06",
    title: "Shipments",
    body: "We handle freight from the factory floor to your door and keep you posted at every checkpoint along the way.",
    spec: "Factory → Door",
  },
];

export const ticker = [
  "Clothing production",
  "Brand development",
  "Mockup design",
  "Embellishment",
  "Brand strategy",
  "Shipments",
  "Nigeria & China",
];

export type Category = "Tees" | "Outerwear" | "Bottoms" | "Sets" | "Headwear";

export type Design = {
  id: string;
  name: string;
  category: Category;
  line?: string;
  /** One image per colourway. The first one shows by default. */
  ways: { label: string; swatch: string; src: string }[];
};

export const designs: Design[] = [
  {
    id: "conqueror",
    name: "Conqueror",
    category: "Tees",
    line: "Legends are not born in peace.",
    ways: [
      { label: "Black", swatch: "#111", src: "/vault/conqueror-black.webp" },
      { label: "White", swatch: "#f4f4f4", src: "/vault/conqueror-white.webp" },
    ],
  },
  {
    id: "no-map",
    name: "No Map Hoodie",
    category: "Outerwear",
    line: "No map. No master. Just survival.",
    ways: [{ label: "Black", swatch: "#111", src: "/vault/no-map-hoodie.webp" }],
  },
  {
    id: "breaking-chains",
    name: "Breaking the Chains",
    category: "Tees",
    line: "Freedom begins where fear ends.",
    ways: [
      { label: "Black", swatch: "#111", src: "/vault/breaking-chains-black.webp" },
      { label: "White", swatch: "#f4f4f4", src: "/vault/breaking-chains-white.webp" },
    ],
  },
  {
    id: "pink-set",
    name: "Zip Crop Set",
    category: "Sets",
    line: "Crop zip, flare pant and headband.",
    ways: [{ label: "Pink", swatch: "#f3a5bf", src: "/vault/pink-set.webp" }],
  },
  {
    id: "into-the-deep",
    name: "Into the Deep",
    category: "Tees",
    line: "Still waters never tell great stories.",
    ways: [
      { label: "White", swatch: "#f4f4f4", src: "/vault/into-the-deep-white.webp" },
      { label: "Black", swatch: "#111", src: "/vault/into-the-deep-black.webp" },
    ],
  },
  {
    id: "jersey-shorts",
    name: "Jersey Shorts",
    category: "Bottoms",
    line: "Mesh basketball cut with curved panels.",
    ways: [
      { label: "Green", swatch: "#127a35", src: "/vault/shorts-green.webp" },
      { label: "Red", swatch: "#d3121b", src: "/vault/shorts-red.webp" },
    ],
  },
  {
    id: "independence",
    name: "Independence",
    category: "Tees",
    line: "The jaguar walks alone.",
    ways: [{ label: "Black", swatch: "#111", src: "/vault/independence.webp" }],
  },
  {
    id: "tracksuit",
    name: "Piped Tracksuit",
    category: "Sets",
    line: "Zip hoodie and wide pant, white piping.",
    ways: [{ label: "Black", swatch: "#111", src: "/vault/tracksuit.webp" }],
  },
  {
    id: "blaze-mode",
    name: "Blaze Mode",
    category: "Tees",
    line: "Rise from the ashes stronger than before.",
    ways: [{ label: "White", swatch: "#f4f4f4", src: "/vault/blaze-mode.webp" }],
  },
  {
    id: "zip-hoodie",
    name: "Piped Zip Hoodie",
    category: "Outerwear",
    line: "Sleeve-print zip-up with contrast piping.",
    ways: [{ label: "Black", swatch: "#111", src: "/vault/zip-hoodie.webp" }],
  },
  {
    id: "strength",
    name: "Strength",
    category: "Tees",
    line: "Time, chains and the will to break both.",
    ways: [{ label: "White", swatch: "#f4f4f4", src: "/vault/strength.webp" }],
  },
  {
    id: "camo-cap",
    name: "Camo Havelock Cap",
    category: "Headwear",
    line: "Digital camo cap with a tie-back neck flap.",
    ways: [{ label: "Camo", swatch: "#7c7454", src: "/vault/camo-cap.webp" }],
  },
  {
    id: "ringer",
    name: "Ringer Tee",
    category: "Tees",
    line: "Contrast collar and cuffs, chest hit.",
    ways: [{ label: "Black & White", swatch: "linear-gradient(90deg,#111 50%,#f4f4f4 50%)", src: "/vault/ringer-tees.webp" }],
  },
  {
    id: "track-pants",
    name: "Wide Track Pant",
    category: "Bottoms",
    line: "Barrel leg, drawcord, piped seams.",
    ways: [{ label: "Black", swatch: "#111", src: "/vault/track-pants.webp" }],
  },
];

export const categories: ("All" | Category)[] = ["All", "Tees", "Outerwear", "Sets", "Bottoms", "Headwear"];

export const process = [
  {
    no: "01",
    title: "Brief",
    body: "Send us your idea on WhatsApp or pull up to the studio: references, sketches, a mood board or just a name.",
    get: "a clear plan",
  },
  {
    no: "02",
    title: "Mockup",
    body: "We turn it into photo-real mockups, front and back, so you can see it, share it and sell it before production.",
    get: "front & back mockups",
  },
  {
    no: "03",
    title: "Sample",
    body: "A physical sample in your fabric, colour and fit. Feel it, wear it, tweak it until it is right.",
    get: "a sample in hand",
  },
  {
    no: "04",
    title: "Production",
    body: "Bulk run in Lagos for speed, or in China for scale. Same spec sheet, same standard.",
    get: "your bulk run",
  },
  {
    no: "05",
    title: "Finish",
    body: "Prints, embroidery, labels, tags and packaging. Every piece checked before it is bagged.",
    get: "shelf-ready pieces",
  },
  {
    no: "06",
    title: "Ship",
    body: "Packed, shipped and tracked to your door. Then we start on the next drop.",
    get: "a tracking number",
  },
];

export const numbers = [
  { value: 100, suffix: "+", label: "Brands manufactured for" },
  { value: 2, suffix: "", label: "Production hubs, Nigeria & China" },
  { value: 50, suffix: "%", label: "Saved on production, mockup first" },
  { value: 6, suffix: "", label: "Services under one roof" },
];

export const makingOptions = ["Tees", "Hoodies", "Sets", "Shorts", "Headwear", "Something else"];
export const stageOptions = ["Just an idea", "I have designs", "I have a sample", "Ready for bulk"];
export const quantityOptions = ["Under 50 pcs", "50–200 pcs", "200–1,000 pcs", "1,000+ pcs"];
