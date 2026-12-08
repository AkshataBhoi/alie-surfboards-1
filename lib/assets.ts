/**
 * ALIE SURFBOARDS — ASSET MANIFEST
 *
 * All photography in `/public/images/*` is temporary, art-directed sample
 * imagery created for layout and visual direction. Replace with final
 * client photography before production launch.
 */

export const ASSET_MANIFEST = {
  brand: {
    logo: {
      src: "/alie-logo.webp",
      alt: "ALIE Surfboards wordmark",
      status: "existing-brand-asset" as const,
    },
  },
  hero: {
    wave: {
      src: "/images/hero-wave.jpg",
      alt: "Surfer riding inside a sweeping ocean barrel wave",
      status: "replaceable-sample-asset" as const,
    },
  },
  editorial: {
    craftFin: {
      src: "/images/craft-fin.jpg",
      alt: "Close-up of a matte dark surfboard fin and rail in coastal morning light",
      status: "replaceable-sample-asset" as const,
    },
    journalSunset: {
      src: "/images/journal-sunset.jpg",
      alt: "Surfer holding a cream surfboard overlooking ocean waves at sunset",
      status: "replaceable-sample-asset" as const,
    },
    boardDetailTail: {
      src: "/images/board-detail-tail.jpg",
      alt: "Close-up of surfboard tail contours and fin setup in studio light",
      status: "replaceable-sample-asset" as const,
    },
  },
  products: {
    horizon: {
      src: "/images/board-horizon.png",
      alt: "The Horizon performance shortboard in warm ivory matte finish",
      status: "replaceable-sample-asset" as const,
    },
    meridian: {
      src: "/images/board-meridian.png",
      alt: "The Meridian twin-fin fish surfboard in deep ocean teal",
      status: "replaceable-sample-asset" as const,
    },
    voyager: {
      src: "/images/board-voyager.png",
      alt: "The Voyager classic single-fin longboard with twin stringers",
      status: "replaceable-sample-asset" as const,
    },
    drift: {
      src: "/images/board-drift.png",
      alt: "The Drift mid-length funboard in natural wood-grain finish",
      status: "replaceable-sample-asset" as const,
    },
  },
} as const;
