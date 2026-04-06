import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  ArrowDown,
  CalendarCheck,
  ChefHat,
  Clock,
  Flame,
  Images,
  MapPin,
  Sparkles,
  UtensilsCrossed,
  Wine,
  type LucideIcon,
} from "lucide-react";
import { clsx } from "clsx";
import { Link } from "react-router-dom";

import { HERO_FRAMES_MANIFEST, photos } from "@/constants.ts";

type HeroFramesManifest = {
  version: number;
  count: number;
  ext: string;
  pad: number;
  prefix: string;
  basePath: string;
};

type NarrativeBlock = {
  icon: LucideIcon;
  kicker: string;
  title: string;
  body: string;
  align: "start" | "end";
  cta?: { to: string; label: string };
};

const NARRATIVE_BLOCKS: NarrativeBlock[] = [
  {
    icon: Flame,
    kicker: "The grill",
    title: "Char where it counts",
    body: "Hardwood embers, careful timing, and plates that land while everything still sings.",
    align: "start",
  },
  {
    icon: UtensilsCrossed,
    kicker: "The table",
    title: "Built to share",
    body: "Small bites that grow into a feast — pass the bowl, pour another glass, stay awhile.",
    align: "end",
  },
  {
    icon: Wine,
    kicker: "The pour",
    title: "Natural wine, honest pours",
    body: "Bottles we love from growers who farm with care — ask us what’s open tonight.",
    align: "start",
  },
  {
    icon: CalendarCheck,
    kicker: "Tonight",
    title: "Save a seat",
    body: "Walk-ins welcome when we have room — reservations for the nights that matter.",
    align: "end",
    cta: { to: "/visit", label: "Book a table" },
  },
  {
    icon: ChefHat,
    kicker: "The kitchen",
    title: "Scratch, every day",
    body: "Stocks that simmer for hours, bread proofed where you can see it, and sauces tasted until they’re right — made for the plate, not just the photo.",
    align: "start",
    cta: { to: "/story", label: "Our story" },
  },
  {
    icon: Images,
    kicker: "The room",
    title: "Light, linen, laughter",
    body: "Candles low, glasses refilled, plates cleared slow — linger if the night allows.",
    align: "end",
    cta: { to: "/gallery", label: "Gallery" },
  },
];

/**
 * Scroll-scrub from page top until the **top** of the visit band (“Plan an evening”)
 * reaches the **top of the viewport** — then progress stays at 1 and the fixed hero hides.
 * (Using `endY - innerHeight` would finish the film ~one viewport earlier.)
 */
function getScrubMetrics(visitBandEl: HTMLElement | null): { progress: number; pastEnd: boolean } {
  if (!visitBandEl) {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / max));
    return { progress, pastEnd: false };
  }
  const header = document.querySelector("header");
  const headerH = header?.getBoundingClientRect().height ?? 0;
  const rect = visitBandEl.getBoundingClientRect();
  const visitTopDoc = rect.top + window.scrollY;
  /** Scroll position where the visit band top sits just under the fixed header */
  const scrubEndScroll = Math.max(0, visitTopDoc - headerH);
  const progress =
    scrubEndScroll <= 0 ? 1 : Math.min(1, Math.max(0, window.scrollY / scrubEndScroll));
  const pastEnd = scrubEndScroll > 0 && window.scrollY >= scrubEndScroll - 1;
  return { progress, pastEnd };
}

function frameSrc(m: HeroFramesManifest, index: number): string {
  const n = String(index + 1).padStart(m.pad, "0");
  return `${m.basePath}${m.prefix}${n}.${m.ext}`;
}

function RevealOnScroll({
  children,
  className,
  reduceMotion,
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  reduceMotion: boolean;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const firedRef = useRef(false);
  const delayRef = useRef<number | undefined>(undefined);
  const [shown, setShown] = useState(reduceMotion);

  useEffect(() => {
    if (reduceMotion) setShown(true);
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion) {
      return;
    }
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting || firedRef.current) continue;
          firedRef.current = true;
          if (delayMs > 0) {
            delayRef.current = window.setTimeout(() => setShown(true), delayMs);
          } else {
            setShown(true);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -2% 0px" },
    );

    io.observe(el);
    return () => {
      io.disconnect();
      if (delayRef.current !== undefined) {
        clearTimeout(delayRef.current);
      }
    };
  }, [reduceMotion, delayMs]);

  return (
    <div
      ref={ref}
      className={clsx(
        reduceMotion
          ? ""
          : "transition-[opacity,transform] duration-[1100ms] ease-out motion-reduce:transition-none",
        shown
          ? "translate-y-0 opacity-100"
          : "translate-y-5 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}

export default function HomePage() {
  const heroImg0Ref = useRef<HTMLImageElement>(null);
  const heroImg1Ref = useRef<HTMLImageElement>(null);
  /** Preloaded `<img>` sources — same order as frame index */
  const frameImagesRef = useRef<HTMLImageElement[]>([]);
  const manifestRef = useRef<HeroFramesManifest | null>(null);
  const lastIdxRef = useRef(-1);
  /** `true` = heroImg0 is on top (visible) */
  const topIs0Ref = useRef(true);
  /** Bumps when a new decode starts so stale `decode()` callbacks are ignored */
  const decodeGenRef = useRef(0);
  const visitBandRef = useRef<HTMLElement>(null);
  const fixedLayerRef = useRef<HTMLDivElement>(null);

  /** `frames` = scroll-scrub WebP sequence; `static` = Unsplash `photos.hero` only */
  const [heroMode, setHeroMode] = useState<"loading" | "frames" | "static">("loading");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(HERO_FRAMES_MANIFEST);
        if (!res.ok) throw new Error("no manifest");
        const manifest = (await res.json()) as HeroFramesManifest;
        if (cancelled) return;
        if (!manifest.count || manifest.count < 1) throw new Error("empty");

        manifestRef.current = manifest;

        const loaded: HTMLImageElement[] = [];
        await Promise.all(
          Array.from({ length: manifest.count }, (_, i) => {
            const src = frameSrc(manifest, i);
            return new Promise<void>((resolve, reject) => {
              const im = new Image();
              im.onload = () => {
                loaded[i] = im;
                resolve();
              };
              im.onerror = () => reject(new Error(src));
              im.src = src;
            });
          }),
        );

        if (cancelled) return;
        frameImagesRef.current = loaded;
        setHeroMode("frames");
      } catch {
        if (!cancelled) {
          manifestRef.current = null;
          frameImagesRef.current = [];
          setHeroMode("static");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useLayoutEffect(() => {
    if (heroMode === "loading") return;

    const img0 = heroImg0Ref.current;
    const img1 = heroImg1Ref.current;
    const manifest = manifestRef.current;
    const fixedLayer = fixedLayerRef.current;
    const visitBand = visitBandRef.current;

    if (heroMode === "frames" && prefersReducedMotion && img0 && manifest) {
      lastIdxRef.current = 0;
      img0.src = frameSrc(manifest, 0);
    }

    if (heroMode === "frames" && !prefersReducedMotion && img0 && img1 && manifest) {
      const first = frameSrc(manifest, 0);
      img0.src = first;
      img1.src = first;
      topIs0Ref.current = true;
      img0.style.zIndex = "2";
      img1.style.zIndex = "1";
      lastIdxRef.current = 0;
      decodeGenRef.current = 0;
    }

    let raf = 0;

    const applyFrame = () => {
      const { progress, pastEnd } = getScrubMetrics(visitBand);
      if (fixedLayer) {
        fixedLayer.style.opacity = pastEnd ? "0" : "";
      }
      if (heroMode === "frames" && !prefersReducedMotion && img0 && img1 && manifest) {
        const idx = Math.min(
          manifest.count - 1,
          Math.max(0, Math.round(progress * (manifest.count - 1))),
        );
        if (idx === lastIdxRef.current) return;

        const preloaded = frameImagesRef.current[idx];
        const url = preloaded?.src ?? frameSrc(manifest, idx);
        const hidden = topIs0Ref.current ? img1 : img0;
        decodeGenRef.current += 1;
        const gen = decodeGenRef.current;
        hidden.src = url;

        const dec = hidden.decode?.() ?? Promise.resolve();
        void dec
          .then(() => {
            if (gen !== decodeGenRef.current) return;
            const { progress: p2 } = getScrubMetrics(visitBand);
            const want = Math.min(
              manifest.count - 1,
              Math.max(0, Math.round(p2 * (manifest.count - 1))),
            );
            if (want !== idx) return;
            topIs0Ref.current = !topIs0Ref.current;
            img0.style.zIndex = topIs0Ref.current ? "2" : "1";
            img1.style.zIndex = topIs0Ref.current ? "1" : "2";
            lastIdxRef.current = idx;
          })
          .catch(() => {});
      }
    };

    const tick = () => {
      raf = 0;
      applyFrame();
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    applyFrame();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    const supportsScrollEnd = "onscrollend" in window;
    const onScrollEnd = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      applyFrame();
    };
    if (supportsScrollEnd) {
      window.addEventListener("scrollend", onScrollEnd, { passive: true });
    }

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (supportsScrollEnd) {
        window.removeEventListener("scrollend", onScrollEnd);
      }
      cancelAnimationFrame(raf);
      if (fixedLayer) fixedLayer.style.opacity = "";
    };
  }, [heroMode, prefersReducedMotion]);

  const useFrameHero = heroMode === "frames";

  return (
    <div className="relative min-h-screen bg-ink font-sans text-cream antialiased">
      <div ref={fixedLayerRef} className="pointer-events-none fixed inset-0 z-0">
        {heroMode === "loading" ? (
          <div className="h-full w-full bg-ink" aria-hidden />
        ) : null}

        {heroMode === "frames" && !prefersReducedMotion ? (
          <div className="absolute inset-0">
            <img
              ref={heroImg0Ref}
              alt=""
              width={960}
              height={540}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center"
              style={{ zIndex: 2 }}
            />
            <img
              ref={heroImg1Ref}
              alt=""
              width={960}
              height={540}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center"
              style={{ zIndex: 1 }}
            />
          </div>
        ) : null}
        {heroMode === "frames" && prefersReducedMotion ? (
          <img
            ref={heroImg0Ref}
            src={manifestRef.current ? frameSrc(manifestRef.current, 0) : undefined}
            alt=""
            width={960}
            height={540}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        ) : null}
        {heroMode === "static" ? (
          <img
            src={photos.hero}
            alt=""
            width={2400}
            height={1600}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        ) : null}

        {/* Localized contrast — not a full-screen wash; food stays brighter center/right */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/5 via-[78%] to-transparent md:from-black/50 md:via-black/10 md:via-[52%]"
          aria-hidden
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-black/18 to-transparent md:from-black/22"
          aria-hidden
        />
        <div
          className="absolute inset-y-0 right-0 hidden w-[38%] bg-gradient-to-l from-black/22 via-transparent to-transparent md:block lg:from-black/18"
          aria-hidden
        />
      </div>

      <div className="relative z-10">
        <section
          id="main"
          tabIndex={-1}
          className="flex min-h-[88svh] flex-col justify-end px-4 pb-16 pt-28 outline-none md:min-h-[90svh] md:px-6 md:pb-20"
          aria-label="Introduction"
        >
          <div className="pointer-events-auto mx-auto w-full max-w-6xl [text-shadow:0_0_1px_rgba(0,0,0,0.8),0_1px_2px_rgba(0,0,0,0.9),0_4px_20px_rgba(0,0,0,0.55),0_12px_40px_rgba(0,0,0,0.35)]">
            <p className="mb-3 flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-amber-100/95">
              <Sparkles className="h-4 w-4 text-amber-200 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]" aria-hidden />
              Est. 2016 · City center
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] text-white md:text-6xl lg:text-7xl">
              Fire, season,
              <br />
              <span className="text-white/95">and a table for you.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/92 md:text-xl">
              Wood-fired plates, natural wine, and slow evenings — inspired by
              coastal markets and the comfort of home.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-ember/25 transition hover:bg-ember/90"
              >
                View tonight&apos;s picks
                <ArrowDown className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                to="/visit"
                className="text-sm font-semibold text-white underline-offset-4 drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)] hover:underline"
              >
                Hours &amp; location
              </Link>
            </div>
            <p className="mt-16 text-xs font-medium uppercase tracking-widest text-white/55 [text-shadow:0_1px_8px_rgba(0,0,0,0.7)]">
              {useFrameHero ? "Scroll — images advance with you" : "Scroll for more"}
            </p>
            {import.meta.env.DEV && heroMode === "static" ? (
              <p className="mt-3 max-w-md text-[11px] leading-relaxed text-cream/35">
                Dev: add <code className="text-cream/50">public/hero-source.mp4</code> →{" "}
                <code className="text-cream/50">bun run extract-frames</code> for scroll frames.
              </p>
            ) : null}
          </div>
        </section>

        <div className="pointer-events-none px-4 pb-20 md:px-6 md:pb-24">
          <div className="mx-auto flex max-w-6xl flex-col">
            {NARRATIVE_BLOCKS.map((block, i) => {
              const Icon = block.icon;
              const isEnd = block.align === "end";
              return (
                <section
                  key={block.title}
                  aria-labelledby={`narrative-${i}-title`}
                  className={clsx(
                    "pointer-events-auto flex min-h-[48svh] flex-col justify-center py-12 md:min-h-[52svh] md:py-14",
                    isEnd ? "items-end text-right" : "items-start text-left",
                  )}
                >
                  <RevealOnScroll
                    reduceMotion={prefersReducedMotion}
                    delayMs={0}
                    className={clsx(
                      "w-full max-w-lg [text-shadow:0_0_1px_rgba(0,0,0,0.75),0_1px_3px_rgba(0,0,0,0.85),0_6px_24px_rgba(0,0,0,0.45)]",
                      isEnd && "md:ml-auto",
                    )}
                  >
                    <p
                      className={clsx(
                        "flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-200/95",
                        isEnd && "md:flex-row-reverse md:justify-end",
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0 text-ember" aria-hidden />
                      {block.kicker}
                    </p>
                    <h2
                      id={`narrative-${i}-title`}
                      className="font-display mt-4 text-3xl font-semibold leading-[1.15] text-cream md:text-4xl"
                    >
                      {block.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-cream/90 md:text-lg">
                      {block.body}
                    </p>
                    {block.cta ? (
                      <Link
                        to={block.cta.to}
                        className="mt-7 inline-block text-sm font-semibold text-cream underline decoration-cream/40 underline-offset-[6px] transition hover:decoration-cream"
                      >
                        {block.cta.label} →
                      </Link>
                    ) : null}
                  </RevealOnScroll>
                </section>
              );
            })}
          </div>
        </div>

        {/* Solid band below scroll narrative — scroll-scrub ends when this block’s top hits the viewport top */}
        <section
          ref={visitBandRef}
          className="relative z-10 border-t border-white/10 bg-ink px-4 py-16 md:px-6 md:py-24"
          aria-labelledby="home-visit-heading"
        >
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200/90">
                Visit
              </p>
              <h2
                id="home-visit-heading"
                className="font-display mt-3 text-3xl font-semibold text-cream md:text-4xl"
              >
                Plan an evening with us
              </h2>
              <p className="mt-4 text-cream/80 leading-relaxed">
                Walk-ins when we have room — reservations for birthdays, anniversaries,
                and the nights you don&apos;t want to leave anything to chance. Ask about
                the chef&apos;s counter for a closer look at the fire.
              </p>
              <ul className="mt-8 space-y-5 text-sm text-cream/85">
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden />
                  <div>
                    <p className="font-semibold text-cream">Tonight &amp; this week</p>
                    <p className="text-cream/75">
                      Tue–Thu 5–11 · Fri–Sat 5–12 · Sun brunch 11–3
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden />
                  <div>
                    <p className="font-semibold text-cream">Old Quarter</p>
                    <p className="text-cream/75">
                      214 Harbor Lane — ten minutes from the station, steps from the water.
                    </p>
                  </div>
                </li>
              </ul>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/visit#reserve"
                  className="inline-flex rounded-full bg-ember px-6 py-3 text-sm font-semibold text-white transition hover:bg-ember/90"
                >
                  Reserve a table
                </Link>
                <Link
                  to="/menu"
                  className="inline-flex items-center rounded-full border border-cream/25 px-6 py-3 text-sm font-semibold text-cream transition hover:border-cream/50"
                >
                  See the menu
                </Link>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-10">
              <UtensilsCrossed className="h-8 w-8 text-ember" aria-hidden />
              <h3 className="font-display mt-4 text-xl font-semibold text-cream">
                Private dining &amp; events
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/75">
                Half of the room can be yours for rehearsal dinners, send-offs, and small
                celebrations. Custom menus, wine pairings, and family-style service —
                tell us what you&apos;re marking and we&apos;ll build around it.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-cream/75">
                Gift cards are available in the dining room or by phone — a nudge toward
                a night out always fits.
              </p>
              <Link
                to="/visit"
                className="mt-6 inline-block text-sm font-semibold text-cream underline decoration-cream/35 underline-offset-[6px] hover:decoration-cream"
              >
                Contact &amp; details →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
