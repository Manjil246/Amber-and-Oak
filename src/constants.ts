/**
 * Scroll-hero WebP sequence — optional. No `<video>` on the site.
 * Regenerate: `bun run extract-frames` (uses `Cheeseburger_transitions_to_202604070204.mp4`
 * or `hero-source.mp4` in `public/`; requires ffmpeg on PATH).
 */
export const HERO_FRAMES_MANIFEST = "/hero-frames/manifest.json";

/** Unsplash — see https://unsplash.com/license */
export const photos = {
  /** Fallback hero when `/hero-frames/manifest.json` is missing */
  hero:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2400&q=85",
  story:
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=80",
  dishBurger:
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
  dishPasta:
    "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=80",
  dishWine:
    "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80",
  gallery1:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
  gallery2:
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80",
  gallery3:
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80",
  gallery4:
    "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=80",
} as const;
