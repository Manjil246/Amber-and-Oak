import { useEffect, useId, useState } from "react";

import { Instagram, Menu, X } from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

import { clsx } from "clsx";

const nav = [
  { to: "/", label: "Home", end: true },
  { to: "/story", label: "Story", end: false },
  { to: "/menu", label: "Menu", end: false },
  { to: "/gallery", label: "Gallery", end: false },
  { to: "/visit", label: "Visit", end: false },
] as const;

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function SiteLayout() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    clsx(
      "rounded-lg px-3 py-2.5 text-base font-medium transition-colors md:px-0 md:py-0",
      isActive
        ? "bg-white/10 text-white md:bg-transparent md:text-ember"
        : "text-cream/85 hover:bg-white/10 hover:text-white md:hover:bg-transparent md:hover:text-cream",
    );

  return (
    <>
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-cream focus:outline-none focus:ring-2 focus:ring-ember"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/90 text-cream backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:gap-4 md:px-6 md:py-4">
          <NavLink
            to="/"
            className="min-w-0 shrink font-display text-lg font-semibold tracking-tight text-cream md:text-xl"
            onClick={() => setMobileOpen(false)}
          >
            Amber <span className="text-ember">&amp;</span> Oak
          </NavLink>

          <nav
            className="hidden items-center gap-6 text-sm font-medium md:flex lg:gap-8"
            aria-label="Primary"
          >
            {nav.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className={navLinkClass}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <NavLink
              to="/visit#reserve"
              className="rounded-full bg-cream px-3 py-2 text-xs font-semibold text-ink transition hover:bg-white sm:text-sm md:px-4"
            >
              Reserve
            </NavLink>

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-cream hover:bg-white/10 md:hidden"
              aria-expanded={mobileOpen}
              aria-controls={menuId}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X className="h-6 w-6" strokeWidth={2} /> : <Menu className="h-6 w-6" strokeWidth={2} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id={menuId}
        className={clsx(
          "fixed inset-0 z-40 flex flex-col pt-[3.75rem] md:hidden",
          mobileOpen ? "pointer-events-auto visible" : "pointer-events-none invisible",
        )}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          className="absolute inset-0 z-0 bg-black/50 backdrop-blur-sm"
          aria-label="Close menu"
          tabIndex={mobileOpen ? 0 : -1}
          onClick={() => setMobileOpen(false)}
        />
        <nav
          className="relative z-[1] ml-auto flex h-[min(100dvh,32rem)] w-[min(100%,20rem)] flex-col gap-1 overflow-y-auto border-l border-white/10 bg-ink p-4 text-cream shadow-2xl"
          aria-label="Mobile primary"
        >
          {nav.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={navLinkClass} onClick={() => setMobileOpen(false)}>
              {label}
            </NavLink>
          ))}
          <NavLink
            to="/visit#reserve"
            className="mt-4 rounded-full bg-cream px-4 py-3 text-center text-sm font-semibold text-ink transition hover:bg-white"
            onClick={() => setMobileOpen(false)}
          >
            Reserve a table
          </NavLink>
        </nav>
      </div>

      <div className="flex flex-col bg-ink">
        <Outlet />
        <footer className="relative z-10 mt-0 shrink-0 border-t border-white/10 bg-ink">
          <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              <div>
                <NavLink to="/" className="font-display text-lg font-semibold text-cream">
                  Amber <span className="text-ember">&amp;</span> Oak
                </NavLink>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">
                  Wood-fired cooking, natural wine, and tables meant for lingering — Old
                  Quarter, city center.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-cream/45">
                  Visit
                </p>
                <p className="mt-3 text-sm text-cream/80">
                  214 Harbor Lane
                  <br />
                  Old Quarter
                </p>
                <p className="mt-3 text-sm text-cream/65">
                  Tue–Thu 5–11
                  <br />
                  Fri–Sat 5–12 · Sun brunch 11–3
                </p>
                <Link
                  to="/visit"
                  className="mt-4 inline-block text-sm font-semibold text-ember underline-offset-2 hover:underline"
                >
                  Hours &amp; map
                </Link>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-cream/45">
                  Explore
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    <Link to="/menu" className="text-cream/75 hover:text-ember">
                      Menu
                    </Link>
                  </li>
                  <li>
                    <Link to="/story" className="text-cream/75 hover:text-ember">
                      Our story
                    </Link>
                  </li>
                  <li>
                    <Link to="/gallery" className="text-cream/75 hover:text-ember">
                      Gallery
                    </Link>
                  </li>
                  <li>
                    <Link to="/visit#reserve" className="text-cream/75 hover:text-ember">
                      Reservations
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-cream/45">
                  Connect
                </p>
                <p className="mt-3 text-sm text-cream/80">
                  <a href="tel:+15555550123" className="hover:text-ember">
                    +1 (555) 555-0123
                  </a>
                </p>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cream/70 hover:text-ember"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                  @amberandoak
                </a>
                <p className="mt-6 text-xs text-cream/45">
                  Newsletter — coming soon. Follow us for openings and one-off menus.
                </p>
              </div>
            </div>
            <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center text-xs text-cream/45 md:flex-row md:text-left">
              <p>
                © {new Date().getFullYear()} Amber &amp; Oak. Imagery on inner pages via{" "}
                <a
                  href="https://unsplash.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ember underline-offset-2 hover:underline"
                >
                  Unsplash
                </a>
                .
              </p>
              <p className="flex flex-wrap justify-center gap-x-4 gap-y-1 md:justify-end">
                <a href="#" className="hover:text-cream">
                  Privacy
                </a>
                <a href="#" className="hover:text-cream">
                  Accessibility
                </a>
                <a href="#" className="hover:text-cream">
                  Careers
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
