import { Link } from "react-router-dom";

import { photos } from "@/constants.ts";

export default function GalleryPage() {
  return (
    <div className="bg-ink font-sans text-cream antialiased">
      <main id="main" className="pt-24 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h1 className="font-display text-3xl font-semibold md:text-4xl">
            The room, the glow, the first bite.
          </h1>
          <p className="mt-4 max-w-2xl text-cream/65 leading-relaxed">
            Linen, low light, and an open line so you can hear the rhythm of the kitchen.
            These frames are a preview — the real thing is warmer, louder, and smells better.
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <GalleryImg
              src={photos.gallery1}
              alt="Elegant dining room with tables set for dinner"
              caption="Dinner service"
            />
            <GalleryImg
              src={photos.gallery2}
              alt="Chef preparing food in an open kitchen"
              caption="Open kitchen"
            />
            <GalleryImg
              src={photos.gallery3}
              alt="Grilled meat and vegetables on a platter"
              caption="From the pass"
            />
            <GalleryImg
              src={photos.gallery4}
              alt="Dessert with chocolate and berries"
              caption="Sweet finish"
            />
          </div>

          <section className="mt-16 grid gap-8 md:grid-cols-2 md:gap-10" aria-labelledby="gallery-more-heading">
            <h2 id="gallery-more-heading" className="sr-only">
              More images
            </h2>
            <figure className="overflow-hidden rounded-xl">
              <img
                src={photos.story}
                alt="Guests sharing plates at a long table"
                width={1200}
                height={800}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover transition duration-500 hover:scale-[1.02]"
              />
              <figcaption className="mt-3 text-sm text-cream/50">
                Long tables, shared plates — the way we like to eat.
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-xl">
              <img
                src={photos.hero}
                alt="Warm restaurant interior with ambient lighting"
                width={1200}
                height={800}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover transition duration-500 hover:scale-[1.02]"
              />
              <figcaption className="mt-3 text-sm text-cream/50">
                The room before the rush — calm before the doors open.
              </figcaption>
            </figure>
          </section>

          <section className="mt-20 border-t border-white/10 pt-16 md:pt-20">
            <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200/90">
                  Events
                </p>
                <h2 className="font-display mt-3 text-2xl font-semibold md:text-3xl">
                  Private hire &amp; celebrations
                </h2>
                <p className="mt-4 text-cream/70 leading-relaxed">
                  Host up to twenty-four in our side room — seated dinner, family-style feasts,
                  or standing receptions with passed bites. We tailor menus, pacing, and wine
                  to the occasion: birthdays, engagements, small weddings, and company dinners.
                </p>
                <p className="mt-4 text-cream/70 leading-relaxed">
                  For buyouts and larger groups, email or call — we&apos;ll walk through dates,
                  minimums, and how the night flows.
                </p>
                <Link
                  to="/visit"
                  className="mt-8 inline-flex rounded-full border border-cream/30 px-6 py-3 text-sm font-semibold text-cream transition hover:border-cream/60"
                >
                  Inquire about events
                </Link>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-10">
                <h3 className="font-display text-lg font-semibold">Visit in person</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">
                  Photos never quite capture the sound of glasses or the heat from the oven.
                  We&apos;d rather you came by — even for a drink at the bar.
                </p>
                <Link
                  to="/visit#reserve"
                  className="mt-6 inline-block text-sm font-semibold text-ember underline-offset-4 hover:underline"
                >
                  Book a table →
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function GalleryImg({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="overflow-hidden rounded-xl">
      <img
        src={src}
        alt={alt}
        width={1000}
        height={750}
        loading="lazy"
        className="aspect-[4/3] h-full w-full object-cover transition duration-500 hover:scale-105"
      />
      <figcaption className="mt-2 text-xs text-cream/45">{caption}</figcaption>
    </figure>
  );
}
