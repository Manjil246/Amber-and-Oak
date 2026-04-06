import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { photos } from "@/constants.ts";

export default function MenuPage() {
  return (
    <div className="bg-ink font-sans text-cream antialiased">
      <main id="main" className="pt-24 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-ember">
                Tonight
              </p>
              <h1 className="font-display mt-2 text-3xl font-semibold md:text-4xl">
                A few things we love right now
              </h1>
            </div>
            <p className="max-w-md text-cream/70">
              Small plates to share, mains from the wood oven, and desserts
              worth the extra walk home. Prices and dishes change with the market —
              this page is a sample of how we cook.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <MenuCard
              image={photos.dishBurger}
              alt="Gourmet burger with melted cheese and fresh toppings"
              title="Oak-smoked burger"
              description="Charred brioche, aged cheddar, pickled onion, and our secret sauce."
              price="18"
            />
            <MenuCard
              image={photos.dishPasta}
              alt="Bowl of pasta with fresh herbs"
              title="Hand-cut pappardelle"
              description="Slow-braised short rib ragu, pecorino, and lemon zest."
              price="24"
            />
            <MenuCard
              image={photos.dishWine}
              alt="Pouring red wine into a glass"
              title="Natural wine flight"
              description="Three pours from small producers — ask us for the story."
              price="22"
            />
          </div>

          <section className="mt-20 border-t border-white/10 pt-16" aria-labelledby="menu-sections-heading">
            <h2 id="menu-sections-heading" className="font-display text-2xl font-semibold md:text-3xl">
              How the menu is built
            </h2>
            <p className="mt-3 max-w-2xl text-cream/70">
              In the restaurant, sections read like a classic bistro board: snacks, raw,
              wood oven, larger plates, sides, and sweets. Below is the kind of lineup you
              might see on a Thursday.
            </p>

            <div className="mt-12 grid gap-12 lg:grid-cols-2">
              <MenuColumn title="To start &amp; share">
                <MenuRow name="Marinated olives &amp; citrus" price="6" />
                <MenuRow name="Grilled sourdough, cultured butter" price="8" />
                <MenuRow name="Crudo of the day, olive oil, sea salt" price="16" />
                <MenuRow name="Charred leeks, anchovy, breadcrumbs" price="14" />
              </MenuColumn>
              <MenuColumn title="From the wood oven">
                <MenuRow name="Focaccia, rosemary, flaky salt" price="9" />
                <MenuRow name="Half chicken, lemon, herbs, jus" price="28" />
                <MenuRow name="Whole branzino, capers, brown butter" price="34" />
                <MenuRow name="Wood-fired carrots, tahini, dukkah" price="15" />
              </MenuColumn>
              <MenuColumn title="Larger plates">
                <MenuRow name="Bavette steak, chimichurri, fries" price="32" />
                <MenuRow name="Duck breast, cherries, bitter greens" price="36" />
                <MenuRow name="Mushroom risotto, parmesan" price="26" />
              </MenuColumn>
              <MenuColumn title="Sweet &amp; cheese">
                <MenuRow name="Olive oil cake, crème fraîche" price="11" />
                <MenuRow name="Chocolate crémeux, sea salt" price="12" />
                <MenuRow name="Cheese selection, honey, crackers" price="18" />
              </MenuColumn>
            </div>
          </section>

          <section className="mt-16 rounded-2xl border border-white/10 bg-white/[0.06] px-8 py-10 md:px-12 md:py-12">
            <h2 className="font-display text-xl font-semibold md:text-2xl">Bar &amp; wine</h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/75">
              Cocktails lean bright and bitter; zero-proof options are built with the same
              care as the rest. The wine list favors low-intervention bottles from Europe
              and the West Coast — glass pours rotate weekly, and we love opening something
              special by the bottle for your table.
            </p>
            <p className="mt-4 text-sm text-cream/55">
              Corkage: $25 per 750ml, limit two bottles per party — waived for bottles that
              are not on our list (call ahead).
            </p>
          </section>

          <section className="mt-14 rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-10">
            <h2 className="font-display text-lg font-semibold text-cream">Dietary notes</h2>
            <p className="mt-3 text-sm text-cream/70 leading-relaxed">
              Vegetarian and vegan dishes are always available; many plates can be adapted.
              Please alert us to allergies when you book or when you arrive — we will do our
              best, though we cannot guarantee an environment free of all allergens.
            </p>
          </section>

          <p className="mt-12 text-center text-sm text-cream/55">
            Planning ahead?{" "}
            <Link to="/visit#reserve" className="font-semibold text-ember underline-offset-2 hover:underline">
              Reserve a table
            </Link>{" "}
            or call the dining room for large parties.
          </p>
        </div>
      </main>
    </div>
  );
}

function MenuCard({
  image,
  alt,
  title,
  description,
  price,
}: {
  image: string;
  alt: string;
  title: string;
  description: string;
  price: string;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-lg shadow-black/20 transition hover:border-white/15">
      <div className="overflow-hidden">
        <img
          src={image}
          alt={alt}
          width={1200}
          height={900}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-display text-xl font-semibold text-cream">{title}</h2>
          <span className="shrink-0 text-sm font-semibold text-ember">${price}</span>
        </div>
        <p className="mt-2 text-sm text-cream/65 leading-relaxed">{description}</p>
      </div>
    </article>
  );
}

function MenuColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="border-b border-white/10 pb-2 font-display text-lg font-semibold text-cream">
        {title}
      </h3>
      <ul className="mt-4 space-y-3">{children}</ul>
    </div>
  );
}

function MenuRow({ name, price }: { name: string; price: string }) {
  return (
    <li className="flex items-baseline justify-between gap-4 text-sm">
      <span className="text-cream/85">{name}</span>
      <span className="shrink-0 font-semibold text-ember">${price}</span>
    </li>
  );
}
