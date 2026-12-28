import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  ALL_DISTANCES,
  IMAGES,
  RATINGS,
  REVIEWS,
  ROOMS,
  SAMPLE_RATE_WINDOW,
} from '../data/hotel';
import { useBookingDrawer } from '../context/BookingDrawerContext';
import { CountUp } from '../components/CountUp';
import {
  HairlineRule,
  LUXURY_EASE,
  MaskedHeading,
  ParallaxFrame,
} from '../components/MotionPrimitives';
import { Reveal } from '../components/Reveal';

const featuredQuotes = REVIEWS.filter(
  (r) =>
    r.id === 'lars' ||
    r.id === 'rajpal' ||
    r.id === 'sophie-duclos' ||
    r.id === 'samuel'
);

const nearbyDining = ALL_DISTANCES.filter((d) => d.category === 'dining');

export function HomePage() {
  const { openDrawer } = useBookingDrawer();
  const heroRef = useRef<HTMLElement | null>(null);
  const lookbookRef = useRef<HTMLDivElement | null>(null);

  const [lookbookProgress, setLookbookProgress] = useState(0.18);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageScale = useTransform(heroScroll, [0, 1], [1.02, 1.09]);
  const heroImageY = useTransform(heroScroll, [0, 1], [0, 48]);

  const updateLookbookProgress = useCallback(() => {
    const el = lookbookRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setLookbookProgress(1);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    setLookbookProgress(Math.max(0.15, Math.min(1, 0.15 + ratio * 0.85)));
  }, []);

  useEffect(() => {
    updateLookbookProgress();
    window.addEventListener('resize', updateLookbookProgress);
    return () => window.removeEventListener('resize', updateLookbookProgress);
  }, [updateLookbookProgress]);

  function scrollLookbook(direction: -1 | 1) {
    const el = lookbookRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.65);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  function stepQuote(direction: -1 | 1) {
    setQuoteIndex(
      (current) => (current + direction + featuredQuotes.length) % featuredQuotes.length
    );
  }

  const activeQuote = featuredQuotes[quoteIndex];

  return (
    <div className="bg-page">
      {/* SECTION 1 — Seamless Edge-to-Edge Viewport Hero */}
      <section
        ref={heroRef}
        className="relative flex h-[100svh] max-h-[920px] min-h-[650px] flex-col justify-end overflow-hidden bg-page"
      >
        {/* Seamless Bleeding Atmospheric Photo (Right 64% on Desktop, Full on Mobile) */}
        <motion.div
          style={{ scale: heroImageScale, y: heroImageY }}
          className="pointer-events-none absolute inset-y-0 right-0 w-full origin-center will-change-transform md:w-[70%] lg:w-[64%]"
        >
          <img
            src={IMAGES.heroMain.src}
            alt={IMAGES.heroMain.alt}
            width={IMAGES.heroMain.width}
            height={IMAGES.heroMain.height}
            fetchPriority="high"
            className="h-full w-full object-cover object-[50%_58%] brightness-[0.94] contrast-[1.03] saturate-[0.92] dark:brightness-[0.72] dark:contrast-[1.06] dark:saturate-[0.78]"
          />
        </motion.div>

        {/* Seamless Multi-Stop Gradient Masks (No Borders, Pure Edge Blending) */}
        <div
          aria-hidden="true"
          style={{ backgroundImage: 'var(--hero-fade-left)' }}
          className="pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          style={{ backgroundImage: 'var(--hero-fade-bottom)' }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Lower-Left Editorial Anchor */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-6 pb-8 sm:px-10 md:pb-12 lg:px-14">
          <div className="max-w-[600px]">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold"
            >
              Kandy · Sri Lanka
            </motion.p>

            <MaskedHeading
              as="h1"
              immediate
              delayStart={0.08}
              lines={['A quiet stay in', 'central Kandy.']}
              className="mt-4 font-serif text-[44px] font-normal leading-[1.05] tracking-[-0.025em] text-ink sm:text-[62px] lg:text-[74px]"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: LUXURY_EASE }}
              className="mt-5 max-w-[46ch] text-[15px] leading-[1.68] text-muted sm:text-[17px]"
            >
              Family-run inn off William Gopallawa Mawatha, steps from Kandy Railway Station
              and city sights.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: LUXURY_EASE }}
              className="mt-8 flex flex-wrap items-center gap-7"
            >
              <button
                type="button"
                onClick={openDrawer}
                className="btn-shimmer inline-flex h-12 cursor-pointer items-center rounded-[2px] bg-cta px-7 text-[13px] font-semibold tracking-[0.04em] text-cta-fg transition-colors hover:bg-cta-hover"
              >
                Book a Stay
              </button>

              <Link
                to="/rooms"
                className="group inline-flex items-center gap-2 text-[14px] font-medium text-ink transition-colors hover:text-gold"
              >
                Explore rooms
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Minimal Bottom Hero Dock — Zero Clipping on 1366x768 & 1440x900 */}
        <div
          style={{ backgroundColor: 'var(--hero-dock-bg)' }}
          className="relative z-10 border-t border-hairline backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center sm:px-10 lg:px-14 lg:py-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12px] tracking-[0.02em] text-muted sm:text-[13px]">
              <span className="tabular-nums">
                <strong className="font-semibold text-ink">
                  {RATINGS.bookingCom.score.toFixed(1)} / 10
                </strong>{' '}
                Booking.com
              </span>
              <span aria-hidden="true" className="opacity-30">·</span>
              <span className="tabular-nums">
                <strong className="font-semibold text-ink">9.1</strong> Staff
              </span>
              <span aria-hidden="true" className="hidden opacity-30 sm:inline">·</span>
              <span className="hidden tabular-nums sm:inline">
                <strong className="font-semibold text-ink">850 m</strong> to Station
              </span>
              <span aria-hidden="true" className="hidden opacity-30 md:inline">·</span>
              <span className="hidden tabular-nums md:inline">
                From <strong className="font-semibold text-ink">US$20</strong> / 2 nights
              </span>
            </div>

            <button
              type="button"
              onClick={openDrawer}
              className="group inline-flex cursor-pointer items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] text-gold transition-colors hover:text-ink"
            >
              Check dates
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Quiet Editorial Manifesto + Asymmetric Bleed Pair */}
      <section className="mx-auto max-w-[1360px] px-6 py-24 sm:px-10 md:py-32 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              The House
            </p>
            <h2 className="mt-5 font-serif text-[30px] font-normal leading-[1.32] tracking-[-0.015em] text-ink sm:text-[36px]">
              Clean rooms, private kitchenettes, and a family-run 24-hour desk right on
              Kandy’s main corridor.
            </h2>
            <p className="mt-6 max-w-[44ch] text-[15px] leading-[1.75] text-muted">
              Free private parking sits behind the street gate (advance reservation needed),
              with shops, bakeries, and rail connections minutes away on foot. Practical
              comfort without unnecessary resort formality.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-hairline pt-6 text-[13px] text-muted">
              <div>
                <p className="text-ink font-medium">Cash on arrival</p>
                <p className="mt-0.5 text-[12px]">No prepayment required</p>
              </div>
              <div>
                <p className="text-ink font-medium">Free WiFi</p>
                <p className="mt-0.5 text-[12px] tabular-nums">7.5 / 10 guest score</p>
              </div>
            </div>

            <div className="mt-9">
              <Link
                to="/facilities"
                className="group inline-flex items-center gap-2 text-[14px] font-medium text-ink underline decoration-hairline underline-offset-8 transition-colors hover:text-gold hover:decoration-gold"
              >
                Explore all facilities
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="relative lg:col-span-7">
            <div className="grid grid-cols-12 items-end gap-4 sm:gap-6">
              <ParallaxFrame offset={18} className="col-span-7 aspect-[4/3] bg-photo-mat">
                <img
                  src={IMAGES.lounge.src}
                  alt={IMAGES.lounge.alt}
                  width={IMAGES.lounge.width}
                  height={IMAGES.lounge.height}
                  loading="lazy"
                  className="h-[116%] w-full object-cover object-center contrast-[1.04] brightness-[0.95] dark:brightness-[0.86]"
                />
              </ParallaxFrame>

              <ParallaxFrame offset={-18} className="col-span-5 mb-6 aspect-[612/785] bg-photo-mat sm:mb-10">
                <img
                  src={IMAGES.exteriorFront.src}
                  alt={IMAGES.exteriorFront.alt}
                  width={IMAGES.exteriorFront.width}
                  height={IMAGES.exteriorFront.height}
                  loading="lazy"
                  className="h-[114%] w-full object-cover object-center contrast-[1.04] brightness-[0.95] dark:brightness-[0.86]"
                />
              </ParallaxFrame>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Full-Width Horizontal Room Lookbook (All 6 Rooms) */}
      <section className="theme-surface border-y border-hairline bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                Accommodations
              </p>
              <h2 className="mt-3 font-serif text-[34px] font-normal leading-tight tracking-[-0.02em] text-ink sm:text-[44px]">
                Six room categories
              </h2>
              <p className="mt-2.5 text-[13px] text-muted tabular-nums">
                Sample 2-night rates ({SAMPLE_RATE_WINDOW.shortRangeLabel}), taxes & charges
                included. Rates vary by dates.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollLookbook(-1)}
                aria-label="Scroll rooms left"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-ink transition-colors hover:border-gold hover:text-gold"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollLookbook(1)}
                aria-label="Scroll rooms right"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-ink transition-colors hover:border-gold hover:text-gold"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll-Snap Horizontal Strip */}
        <div
          ref={lookbookRef}
          onScroll={updateLookbookProgress}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 sm:gap-8 sm:px-10 lg:px-14"
        >
          {ROOMS.map((room) => {
            const isPortrait = room.image.orientation === 'portrait';
            return (
              <article
                key={room.slug}
                className="group w-[82vw] max-w-[420px] shrink-0 snap-start sm:w-[46vw] lg:w-[34vw]"
              >
                <Link
                  to={`/rooms/${room.slug}`}
                  className={`block aspect-[4/3] overflow-hidden bg-photo-mat ${
                    isPortrait ? 'p-3' : ''
                  }`}
                >
                  <img
                    src={room.image.src}
                    alt={room.image.alt}
                    width={room.image.width}
                    height={room.image.height}
                    loading="lazy"
                    className={`h-full w-full contrast-[1.04] brightness-[0.95] transition-transform duration-700 ease-out group-hover:scale-[1.04] dark:brightness-[0.88] ${
                      isPortrait ? 'object-contain' : 'object-cover object-center'
                    }`}
                  />
                </Link>

                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-hairline pb-4">
                  <h3 className="font-serif text-[22px] font-normal leading-snug text-ink">
                    <Link
                      to={`/rooms/${room.slug}`}
                      className="transition-colors hover:text-gold"
                    >
                      {room.name}
                    </Link>
                  </h3>
                  <span className="shrink-0 font-serif text-[20px] tabular-nums text-gold">
                    US${room.samplePriceUsd2Nights}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between gap-4 text-[13px] text-muted">
                  <p className="tabular-nums">
                    {room.maxGuests} {room.maxGuests === 1 ? 'guest' : 'guests'} ·{' '}
                    {room.sizeSqm ? `${room.sizeSqm} m²` : 'Size unlisted'} ·{' '}
                    <span className={room.hasAC ? 'text-ink' : ''}>
                      {room.hasAC ? 'A/C' : 'Confirm A/C'}
                    </span>
                  </p>
                  <Link
                    to={`/rooms/${room.slug}`}
                    className="inline-flex shrink-0 items-center gap-1 text-ink transition-colors group-hover:text-gold"
                    aria-label={`View ${room.name}`}
                  >
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Hairline Progress Indicator + All Rooms Link */}
        <div className="mx-auto mt-8 flex max-w-[1360px] flex-col justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-10 lg:px-14">
          <div className="h-px w-full max-w-[320px] overflow-hidden bg-hairline">
            <div
              className="h-full origin-left bg-gold transition-transform duration-300"
              style={{ transform: `scaleX(${lookbookProgress})` }}
              aria-hidden="true"
            />
          </div>
          <Link
            to="/rooms"
            className="group inline-flex shrink-0 items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-gold"
          >
            Compare all 6 rooms
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      {/* SECTION 4 — 50/50 Full-Bleed Split Bands (Kitchen + Terrace / Location) */}
      <section aria-label="Spaces and surroundings">
        {/* Band A — Private Kitchen */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden bg-photo-mat lg:aspect-auto lg:min-h-[540px]">
            <img
              src={IMAGES.kitchen.src}
              alt={IMAGES.kitchen.alt}
              width={IMAGES.kitchen.width}
              height={IMAGES.kitchen.height}
              loading="lazy"
              className="h-full w-full object-cover object-center contrast-[1.04] brightness-[0.94] dark:brightness-[0.82]"
            />
          </div>

          <div className="flex items-center px-6 py-16 sm:px-10 lg:px-20 lg:py-24">
            <Reveal className="max-w-[460px]">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                Everyday Ease
              </p>
              <h2 className="mt-4 font-serif text-[32px] font-normal leading-[1.15] text-ink sm:text-[40px]">
                Private kitchenettes across every room.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.72] text-muted">
                Each room listing includes a private kitchen setup with electric kettle,
                refrigerator, and dining area — ideal for morning tea before early hill-country
                trains or simple meals in.
              </p>
              <p className="mt-5 border-l border-gold/60 pl-4 text-[13px] leading-relaxed text-muted">
                No on-site restaurant. Nearby dining includes{' '}
                {nearbyDining.map((d, i) => (
                  <span key={d.name}>
                    <span className="text-ink">{d.name.replace(/ \(.*\)/, '')}</span> ({d.distance})
                    {i < nearbyDining.length - 2 ? ', ' : i === nearbyDining.length - 2 ? ', and ' : '.'}
                  </span>
                ))}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Band B — Terrace & Kandy Access (Billboard Cropped Cleanly) */}
        <div className="grid grid-cols-1 border-t border-hairline lg:grid-cols-2">
          <div className="order-2 flex items-center px-6 py-16 sm:px-10 lg:order-1 lg:px-20 lg:py-24">
            <Reveal className="max-w-[460px]">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                Central Kandy Access
              </p>
              <h2 className="mt-4 font-serif text-[32px] font-normal leading-[1.15] text-ink sm:text-[40px]">
                Minutes to rail, parks, and the Tooth Relic.
              </h2>

              <HairlineRule className="mt-7" />
              <dl className="divide-y divide-hairline text-[14px]">
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-muted">Kandy Railway Station</dt>
                  <dd className="tabular-nums font-medium text-ink">850 m</dd>
                </div>
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-muted">Temple of the Sacred Tooth Relic</dt>
                  <dd className="tabular-nums font-medium text-ink">~1.7 km*</dd>
                </div>
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-muted">Kandy Lake</dt>
                  <dd className="tabular-nums font-medium text-ink">2.6 km</dd>
                </div>
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-muted">Royal Botanic Gardens</dt>
                  <dd className="tabular-nums font-medium text-ink">4.7 km</dd>
                </div>
              </dl>

              <div className="mt-8">
                <Link
                  to="/location"
                  className="group inline-flex items-center gap-2 text-[14px] font-medium text-ink underline decoration-hairline underline-offset-8 transition-colors hover:text-gold hover:decoration-gold"
                >
                  Open full map & distances
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="order-1 aspect-[16/10] overflow-hidden bg-photo-mat lg:order-2 lg:aspect-auto lg:min-h-[540px]">
            <img
              src={IMAGES.terraceView.src}
              alt={IMAGES.terraceView.alt}
              width={IMAGES.terraceView.width}
              height={IMAGES.terraceView.height}
              loading="lazy"
              className="h-full w-full origin-top-left scale-[1.24] object-cover object-[18%_28%] contrast-[1.04] brightness-[0.94] dark:brightness-[0.82]"
            />
          </div>
        </div>
      </section>

      {/* SECTION 5 — Guest Voices & Ratings Monument */}
      <section className="theme-surface border-t border-hairline bg-surface py-24 md:py-32">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Oversized Rating Monument */}
            <Reveal className="lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                Guest Score
              </p>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-serif text-[78px] font-normal leading-none tracking-[-0.03em] text-ink sm:text-[96px]">
                  <CountUp to={RATINGS.bookingCom.score} decimals={1} />
                </span>
                <span className="font-serif text-[26px] text-muted">/ 10</span>
              </div>
              <p className="mt-2 text-[14px] text-muted tabular-nums">
                Booking.com ({RATINGS.bookingCom.reviewCount} reviews) · Google Maps{' '}
                {RATINGS.googleMaps.score.toFixed(1)}/5 ({RATINGS.googleMaps.reviewCount})
              </p>

              <div className="mt-9 space-y-4 border-t border-hairline pt-7">
                {[
                  { label: 'Staff', score: 9.1 },
                  { label: 'Value for money', score: 8.5 },
                  { label: 'Location', score: 8.4 },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-[13px]">
                      <span className="text-muted">{bar.label}</span>
                      <span className="tabular-nums font-medium text-ink">
                        {bar.score.toFixed(1)}
                      </span>
                    </div>
                    <div className="mt-2 h-px w-full bg-hairline">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: bar.score / 10 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.85, ease: LUXURY_EASE }}
                        className="h-full origin-left bg-gold"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Interactive Quote Switcher */}
            <div className="lg:col-span-7">
              <div className="min-h-[240px] border-l border-hairline pl-6 sm:pl-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeQuote.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  >
                    <blockquote className="font-serif text-[25px] font-normal leading-[1.45] text-ink sm:text-[32px]">
                      “{activeQuote.quote}”
                    </blockquote>
                    <p className="mt-8 text-[13px] text-muted">
                      <span className="font-semibold text-ink">{activeQuote.author}</span>
                      {activeQuote.country ? ` · ${activeQuote.country}` : ''} ·{' '}
                      {activeQuote.source}
                      {activeQuote.ratingLabel ? ` (${activeQuote.ratingLabel})` : ''} ·{' '}
                      {activeQuote.dateLabel}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-6 pl-6 sm:pl-10">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => stepQuote(-1)}
                    aria-label="Previous guest quote"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-ink transition-colors hover:border-gold hover:text-gold"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepQuote(1)}
                    aria-label="Next guest quote"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-ink transition-colors hover:border-gold hover:text-gold"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="ml-2 text-[12px] tabular-nums text-muted">
                    {quoteIndex + 1} / {featuredQuotes.length}
                  </span>
                </div>

                <Link
                  to="/reviews"
                  className="group inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-gold"
                >
                  All reviews & ratings
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
