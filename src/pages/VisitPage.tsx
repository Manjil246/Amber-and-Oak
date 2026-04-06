import { Bus, Car, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export default function VisitPage() {
  return (
    <div className="bg-ink font-sans text-cream antialiased">
      <main id="main" className="pt-24 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-12 rounded-2xl bg-ink p-8 text-cream md:grid-cols-2 md:gap-16 md:p-12 lg:p-16">
            <div>
              <h1 className="font-display text-3xl font-semibold md:text-4xl">
                Find us
              </h1>
              <ul className="mt-8 space-y-6 text-cream/90">
                <li className="flex gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden />
                  <div>
                    <p className="font-semibold text-cream">Amber &amp; Oak</p>
                    <p className="text-cream/80">214 Harbor Lane, Old Quarter</p>
                    <p className="text-cream/80">City center — 10 min from the station</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden />
                  <div>
                    <p className="font-semibold text-cream">Hours</p>
                    <p className="text-cream/80">Tue–Thu 5pm–11pm</p>
                    <p className="text-cream/80">Fri–Sat 5pm–12am · Sun brunch 11am–3pm</p>
                    <p className="mt-2 text-sm text-cream/55">
                      Closed Mondays — we rest, reset, and prep.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden />
                  <div>
                    <p className="font-semibold text-cream">Call</p>
                    <a
                      href="tel:+15555550123"
                      className="text-cream/80 underline-offset-2 hover:text-cream hover:underline"
                    >
                      +1 (555) 555-0123
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden />
                  <div>
                    <p className="font-semibold text-cream">Email</p>
                    <a
                      href="mailto:hello@amberandoak.example"
                      className="text-cream/80 underline-offset-2 hover:text-cream hover:underline"
                    >
                      hello@amberandoak.example
                    </a>
                    <p className="mt-1 text-sm text-cream/55">Events &amp; large parties</p>
                  </div>
                </li>
              </ul>
            </div>

            <div
              id="reserve"
              className="rounded-2xl border border-cream/15 bg-cream/5 p-8 backdrop-blur-sm"
            >
              <h2 className="font-display text-2xl font-semibold text-cream">
                Reserve a table
              </h2>
              <p className="mt-2 text-sm text-cream/70">
                Demo form — wire this to your booking tool when ready.
              </p>
              <form
                className="mt-8 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <div>
                  <label htmlFor="visit-name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="visit-name"
                    name="name"
                    type="text"
                    placeholder="Name"
                    className="w-full rounded-xl border border-cream/20 bg-ink/60 px-4 py-3 text-cream placeholder:text-cream/40 focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="visit-date" className="sr-only">
                      Date
                    </label>
                    <input
                      id="visit-date"
                      name="date"
                      type="date"
                      className="w-full rounded-xl border border-cream/20 bg-ink/60 px-4 py-3 text-cream focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
                    />
                  </div>
                  <div>
                    <label htmlFor="visit-guests" className="sr-only">
                      Guests
                    </label>
                    <select
                      id="visit-guests"
                      name="guests"
                      className="w-full rounded-xl border border-cream/20 bg-ink/60 px-4 py-3 text-cream focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember"
                      defaultValue="2"
                    >
                      <option value="1">1 guest</option>
                      <option value="2">2 guests</option>
                      <option value="3">3 guests</option>
                      <option value="4">4 guests</option>
                      <option value="5">5+ guests</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-ember py-3 text-sm font-semibold text-white transition hover:bg-ember/90"
                >
                  Request reservation
                </button>
              </form>
            </div>
          </div>

          <section className="mt-16 grid gap-10 md:grid-cols-2 md:gap-12" aria-labelledby="getting-here-heading">
            <div>
              <h2 id="getting-here-heading" className="font-display text-2xl font-semibold text-cream">
                Getting here
              </h2>
              <ul className="mt-6 space-y-5 text-cream/75">
                <li className="flex gap-3">
                  <Bus className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden />
                  <div>
                    <p className="font-semibold text-cream">Transit</p>
                    <p className="text-sm leading-relaxed">
                      Harbor Lane tram stop (lines 2 &amp; 5) — two blocks west. Central
                      Station is a 10-minute walk along the waterfront path.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Car className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden />
                  <div>
                    <p className="font-semibold text-cream">Parking</p>
                    <p className="text-sm leading-relaxed">
                      Metered street parking on Harbor and Pier; public garage on Anchor
                      Street (validated after 6pm with same-day receipt — ask your server).
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <div className="relative aspect-[4/3] min-h-[220px] w-full overflow-hidden rounded-2xl border border-white/10 shadow-lg shadow-black/30">
                <iframe
                  title="Map of Nepal"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=80.05%2C26.35%2C88.2%2C30.45&amp;layer=mapnik"
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="text-xs text-cream/45">
                Country overview (OpenStreetMap).{" "}
                <a
                  href="https://www.openstreetmap.org/?mlat=27.7172&mlon=85.3240#map=8/27.72/85.32"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ember underline-offset-2 hover:underline"
                >
                  Open centered on Kathmandu
                </a>{" "}
                — swap the embed for your exact venue when you publish.
              </p>
            </div>
          </section>

          <section className="mt-16 border-t border-white/10 pt-16" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="font-display text-2xl font-semibold text-cream">
              Before you arrive
            </h2>
            <dl className="mt-8 space-y-8">
              <FaqItem question="Do you take walk-ins?">
                Yes, especially early evening and at the bar. For Friday and Saturday prime
                time, booking ahead is safest — we hold a portion of tables for neighbors
                and spontaneity.
              </FaqItem>
              <FaqItem question="Large parties &amp; splits">
                Groups of 8+ should call or email so we can plan seating and pacing. For
                parties of 6 or more we may add a modest service charge; one check per
                table unless arranged in advance.
              </FaqItem>
              <FaqItem question="Dress code">
                Come as you are — we care more about kindness than collars. Some guests dress
                up for anniversaries; others roll in from the office. Both fit.
              </FaqItem>
              <FaqItem question="Kids &amp; accessibility">
                Children are welcome; we have high chairs and a short list of kid-friendly
                plates. The dining room is step-free from the street; accessible restroom
                on the main floor — tell us if you need a specific table.
              </FaqItem>
            </dl>
          </section>

          <p className="mt-14 text-center text-sm text-cream/55">
            Curious about the menu?{" "}
            <Link to="/menu" className="font-semibold text-ember underline-offset-2 hover:underline">
              See what we&apos;re cooking
            </Link>
            .
          </p>
        </div>
      </main>
    </div>
  );
}

function FaqItem({ question, children }: { question: string; children: ReactNode }) {
  return (
    <div>
      <dt className="font-semibold text-cream">{question}</dt>
      <dd className="mt-2 text-sm text-cream/70 leading-relaxed">{children}</dd>
    </div>
  );
}
