import { ASSET_MANIFEST } from "./assets";

export type BoardCategory = "Shortboard" | "Fish" | "Longboard" | "Funboard";

export interface SurfboardProduct {
  id: string;
  slug: string;
  name: string;
  category: BoardCategory;
  price: number;
  featured: boolean;
  tagline: string;
  description: string;
  dimensions: string;
  volume: string;
  construction: string;
  finSetup: string;
  tailShape: string;
  waveRange: string;
  availability: "In Stock" | "Made to Order";
  shippingNote: string;
  images: {
    src: string;
    alt: string;
    label: string;
  }[];
  specsNote: string;
}

export const PRODUCTS: SurfboardProduct[] = [
  {
    id: "alie-horizon-01",
    slug: "the-horizon",
    name: "The Horizon",
    category: "Shortboard",
    price: 799,
    featured: true,
    tagline: "Responsive rail-to-rail precision for clean, hollow surf.",
    description:
      "Shaped for decisive pocket surfing, The Horizon pairs a subtle single-to-double concave with refined medium rails. It accelerates effortlessly off the top while maintaining hold through steep sections.",
    dimensions: "6'0\" × 19 1/4\" × 2 7/16\"",
    volume: "29.4 L",
    construction: "PU Core / 4+4 oz Deck, 4 oz Bottom Glassing (Sample Spec)",
    finSetup: "Thruster (3-Fin Box)",
    tailShape: "Rounded Squash",
    waveRange: "3–8 ft",
    availability: "In Stock",
    shippingNote: "Ships within 5–7 business days in custom reinforced board packaging.",
    images: [
      {
        src: ASSET_MANIFEST.products.horizon.src,
        alt: ASSET_MANIFEST.products.horizon.alt,
        label: "Full Deck",
      },
      {
        src: ASSET_MANIFEST.editorial.boardDetailTail.src,
        alt: ASSET_MANIFEST.editorial.boardDetailTail.alt,
        label: "Tail & Fin Detail",
      },
      {
        src: ASSET_MANIFEST.editorial.craftFin.src,
        alt: ASSET_MANIFEST.editorial.craftFin.alt,
        label: "Rail & Glassing",
      },
    ],
    specsNote: "Sample specification data for demonstration.",
  },
  {
    id: "alie-meridian-02",
    slug: "the-meridian",
    name: "The Meridian",
    category: "Fish",
    price: 849,
    featured: true,
    tagline: "Fast, fluid twin-fin glide for playful coastal point breaks.",
    description:
      "With generous chest volume and a deep swallow tail, The Meridian carries speed across flat sections without sacrificing crisp, drawn-out carves on open faces.",
    dimensions: "5'8\" × 20 1/2\" × 2 1/2\"",
    volume: "33.1 L",
    construction: "Deep Atlantic Resin Tint / Polystyrene & Epoxy Layup (Sample Spec)",
    finSetup: "Twin Keel",
    tailShape: "Classic Swallow",
    waveRange: "2–6 ft",
    availability: "In Stock",
    shippingNote: "Ships within 5–7 business days in custom reinforced board packaging.",
    images: [
      {
        src: ASSET_MANIFEST.products.meridian.src,
        alt: ASSET_MANIFEST.products.meridian.alt,
        label: "Full Deck",
      },
      {
        src: ASSET_MANIFEST.editorial.craftFin.src,
        alt: ASSET_MANIFEST.editorial.craftFin.alt,
        label: "Fin & Rail",
      },
      {
        src: ASSET_MANIFEST.editorial.boardDetailTail.src,
        alt: ASSET_MANIFEST.editorial.boardDetailTail.alt,
        label: "Tail Contour",
      },
    ],
    specsNote: "Sample specification data for demonstration.",
  },
  {
    id: "alie-voyager-03",
    slug: "the-voyager",
    name: "The Voyager",
    category: "Longboard",
    price: 1099,
    featured: true,
    tagline: "Balanced nose-riding stability with timeless twin-stringer poise.",
    description:
      "Built for unhurried mornings and long point waves, The Voyager combines a wide, forgiving nose concave with a rolled bottom that links effortless cross-steps to smooth cutbacks.",
    dimensions: "9'2\" × 22 3/4\" × 2 7/8\"",
    volume: "68.5 L",
    construction: "Twin Walnut Stringer / 6+6 oz Deck, 6 oz Bottom (Sample Spec)",
    finSetup: "Single Fin Center Box",
    tailShape: "Square Tail",
    waveRange: "1–5 ft",
    availability: "In Stock",
    shippingNote: "Oversized freight delivery within 7–10 business days.",
    images: [
      {
        src: ASSET_MANIFEST.products.voyager.src,
        alt: ASSET_MANIFEST.products.voyager.alt,
        label: "Full Deck",
      },
      {
        src: ASSET_MANIFEST.editorial.boardDetailTail.src,
        alt: ASSET_MANIFEST.editorial.boardDetailTail.alt,
        label: "Stringer & Tail",
      },
      {
        src: ASSET_MANIFEST.editorial.journalSunset.src,
        alt: ASSET_MANIFEST.editorial.journalSunset.alt,
        label: "In the Lineup",
      },
    ],
    specsNote: "Sample specification data for demonstration.",
  },
  {
    id: "alie-drift-04",
    slug: "the-drift",
    name: "The Drift",
    category: "Funboard",
    price: 849,
    featured: true,
    tagline: "Approachable mid-length versatility with warm timber aesthetics.",
    description:
      "Designed as a daily driver for changing tides, The Drift paddles like a larger board while turning cleanly off the tail. Ideal for surfers seeking one dependable outline.",
    dimensions: "7'2\" × 21 1/4\" × 2 3/4\"",
    volume: "46.8 L",
    construction: "Cedar Veneer Sandwich / Epoxy Glassing (Sample Spec)",
    finSetup: "2+1 (Center Box + Side Bites)",
    tailShape: "Rounded Pin",
    waveRange: "2–7 ft",
    availability: "Made to Order",
    shippingNote: "Crafted to order; ships in 2–3 weeks.",
    images: [
      {
        src: ASSET_MANIFEST.products.drift.src,
        alt: ASSET_MANIFEST.products.drift.alt,
        label: "Full Deck",
      },
      {
        src: ASSET_MANIFEST.editorial.craftFin.src,
        alt: ASSET_MANIFEST.editorial.craftFin.alt,
        label: "Rail & Grain",
      },
      {
        src: ASSET_MANIFEST.editorial.boardDetailTail.src,
        alt: ASSET_MANIFEST.editorial.boardDetailTail.alt,
        label: "2+1 Fin Box",
      },
    ],
    specsNote: "Sample specification data for demonstration.",
  },
  {
    id: "alie-solstice-05",
    slug: "the-solstice",
    name: "The Solstice",
    category: "Shortboard",
    price: 829,
    featured: false,
    tagline: "Step-up outline built for overhead reefs and winter swells.",
    description:
      "With a slightly pulled-in tail and extra length under the chest, The Solstice provides confident paddle entry and reliable hold when the swell climbs overhead.",
    dimensions: "6'4\" × 19 1/8\" × 2 1/2\"",
    volume: "31.8 L",
    construction: "PU Core / Reinforced Tail Patch (Sample Spec)",
    finSetup: "Thruster / Quad Convertible",
    tailShape: "Thumb Tail",
    waveRange: "4–10 ft",
    availability: "In Stock",
    shippingNote: "Ships within 5–7 business days in custom reinforced board packaging.",
    images: [
      {
        src: ASSET_MANIFEST.products.horizon.src,
        alt: "The Solstice step-up shortboard",
        label: "Full Deck",
      },
      {
        src: ASSET_MANIFEST.editorial.boardDetailTail.src,
        alt: ASSET_MANIFEST.editorial.boardDetailTail.alt,
        label: "Tail Detail",
      },
    ],
    specsNote: "Sample specification data for demonstration.",
  },
  {
    id: "alie-cove-06",
    slug: "the-cove",
    name: "The Cove",
    category: "Fish",
    price: 879,
    featured: false,
    tagline: "Trim-focused mid-fish for drawing clean lines on soft walls.",
    description:
      "A slightly stretched fish outline that blends twin-fin release with down-the-line trim, suited for peeling beach breaks and mellow reef passes.",
    dimensions: "6'2\" × 20 3/4\" × 2 5/8\"",
    volume: "37.4 L",
    construction: "Resin Tint / 6+4 oz Glassing (Sample Spec)",
    finSetup: "Twin Fin",
    tailShape: "Deep Swallow",
    waveRange: "2–6 ft",
    availability: "In Stock",
    shippingNote: "Ships within 5–7 business days in custom reinforced board packaging.",
    images: [
      {
        src: ASSET_MANIFEST.products.meridian.src,
        alt: "The Cove mid-fish surfboard",
        label: "Full Deck",
      },
      {
        src: ASSET_MANIFEST.editorial.craftFin.src,
        alt: ASSET_MANIFEST.editorial.craftFin.alt,
        label: "Fin & Rail",
      },
    ],
    specsNote: "Sample specification data for demonstration.",
  },
];

export const BOARD_CATEGORIES: BoardCategory[] = [
  "Shortboard",
  "Fish",
  "Longboard",
  "Funboard",
];

export function getFeaturedProducts(): SurfboardProduct[] {
  return PRODUCTS.filter((p) => p.featured);
}

export function getProductBySlug(slug: string): SurfboardProduct | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(currentSlug: string, limit = 3): SurfboardProduct[] {
  return PRODUCTS.filter((p) => p.slug !== currentSlug).slice(0, limit);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}
