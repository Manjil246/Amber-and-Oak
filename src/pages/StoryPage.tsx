import { Heart, Leaf, Clock, MapPin, Quote, UtensilsCrossed } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { photos } from "@/constants.ts";

export default function StoryPage() {
  return (
    <div className="bg-ink font-sans text-cream antialiased">
      <main id="main" className="pt-24">
        <section
          className="border-b border-white/10 py-16 md:py-24"
          aria-labelledby="story-heading"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:items-center md:gap-16 md:px-6">
            <div className="order-2 md:order-1">
              <h1
                id="story-heading"
                className="font-display text-3xl font-semibold md:text-4xl"
              >
                We cook like we&apos;re feeding friends.
              </h1>
              <p className="mt-6 text-cream/75 leading-relaxed">
                Amber &amp; Oak started as a tiny kitchen and a belief that
                great food does not need a white tablecloth — just honest
                ingredients, a hot grill, and room to linger. Our menu shifts
                with the week: what farmers bring, what the sea offers, what
                sounds good after service.
              </p>
              <p className="mt-4 text-cream/75 leading-relaxed">
                Pull up a chair. Order another bottle. Stay until the candles
                burn low.
              </p>
            </div>
            <div className="order-1 overflow-hidden rounded-2xl border border-white/10 shadow-xl shadow-black/20 md:order-2">
              <img
                src={photos.story}
                alt="Shared plates and warm lighting at the table"
                width={1400}
                height={933}
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 py-14">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-10 px-4 text-center md:gap-16 md:px-6">
            <Stat icon={<UtensilsCrossed className="h-6 w-6" />} label="Covers" value="48" />
            <Stat icon={<Clock className="h-6 w-6" />} label="Kitchen till late" value="Fri–Sat" />
            <Stat icon={<MapPin className="h-6 w-6" />} label="Neighborhood" value="Old Quarter" />
          </div>
        </section>

        <section className="border-b border-white/10 py-16 md:py-24" aria-labelledby="timeline-heading">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <h2 id="timeline-heading" className="font-display text-2xl font-semibold md:text-3xl">
              A short history
            </h2>
            <ol className="mt-10 space-y-8 border-l-2 border-ember/40 pl-8 md:pl-10">
              <TimelineItem year="2016" title="First service">
                Two tables, a borrowed mixer, and a menu written on a chalkboard. We sold out
                of bread by eight.
              </TimelineItem>
              <TimelineItem year="2019" title="The wood oven">
                We rebuilt the line around live fire — pizzas at lunch, embers for dinner,
                and the smell that pulls people in off the street.
              </TimelineItem>
              <TimelineItem year="Today" title="Same promise">
                Still no shortcuts. Still changing the menu when the market does. Still
                saving a few seats for walk-ins.
              </TimelineItem>
            </ol>
          </div>
        </section>

        <section className="border-b border-white/10 bg-white/[0.04] py-16 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:items-start md:gap-16 md:px-6">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ember/20 text-ember">
                <Leaf className="h-6 w-6" aria-hidden />
              </div>
              <h2 className="font-display mt-6 text-2xl font-semibold md:text-3xl">
                Sourcing &amp; seasons
              </h2>
              <p className="mt-4 text-cream/75 leading-relaxed">
                We work with growers and fishers we know by name. When tomatoes are absurdly
                good, they go on the menu until the crate is empty. Same for citrus, game,
                and whatever the foragers drop off in mismatched boxes.
              </p>
              <p className="mt-4 text-cream/75 leading-relaxed">
                Dietary needs matter — tell your server and the kitchen will adjust where we
                can. We are not a dedicated allergen-free facility, but we take care.
              </p>
            </div>
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ember/20 text-ember">
                <Heart className="h-6 w-6" aria-hidden />
              </div>
              <h2 className="font-display mt-6 text-2xl font-semibold md:text-3xl">
                The team
              </h2>
              <p className="mt-4 text-cream/75 leading-relaxed">
                Front and back share tips. Prep starts early; someone is always tasting the
                stock. If you love this work, we hire for heart first — technique comes
                with time at the pass.
              </p>
              <blockquote className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <Quote className="h-8 w-8 text-ember/60" aria-hidden />
                <p className="mt-3 text-cream/85 leading-relaxed">
                  &ldquo;We are not chasing stars. We are chasing the moment the guest puts
                  down the fork and grins.&rdquo;
                </p>
                <footer className="mt-4 text-sm font-semibold text-cream">— Mara, chef-owner</footer>
              </blockquote>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 md:gap-6">
              <figure className="overflow-hidden rounded-2xl border border-white/10 shadow-lg shadow-black/25">
                <img
                  src={photos.gallery2}
                  alt="Chef at work in the open kitchen"
                  width={1000}
                  height={750}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-[1.02]"
                />
                <figcaption className="border-t border-white/10 bg-white/[0.03] px-3 py-2 text-center text-xs text-cream/50">
                  The line — calm focus before service.
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-white/10 shadow-lg shadow-black/25">
                <img
                  src={photos.dishWine}
                  alt="Natural wine being poured into a glass"
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-[1.02]"
                />
                <figcaption className="border-t border-white/10 bg-white/[0.03] px-3 py-2 text-center text-xs text-cream/50">
                  The bar — pours that match the plate.
                </figcaption>
              </figure>
            </div>
            <p className="mx-auto mt-10 max-w-2xl text-center text-cream/70 leading-relaxed">
              Ready for the current menu? We post highlights often — the full list is in the
              dining room.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                to="/menu"
                className="inline-flex rounded-full bg-ember px-6 py-3 text-sm font-semibold text-white transition hover:bg-ember/90"
              >
                View menu
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ember/20 text-ember">
        {icon}
      </div>
      <p className="font-display text-2xl font-semibold">{value}</p>
      <p className="text-sm text-cream/55">{label}</p>
    </div>
  );
}

function TimelineItem({
  year,
  title,
  children,
}: {
  year: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <li className="relative">
      <span className="absolute -left-[calc(2rem+2px)] top-1 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-ink bg-ember md:-left-[calc(2.5rem+2px)]" />
      <p className="text-sm font-semibold uppercase tracking-wider text-ember">{year}</p>
      <h3 className="font-display mt-1 text-lg font-semibold text-cream">{title}</h3>
      <p className="mt-2 text-cream/75 leading-relaxed">{children}</p>
    </li>
  );
}
