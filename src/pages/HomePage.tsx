import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { IMAGES, RATINGS, REVIEWS, ROOMS } from '../data/hotel';
import { useCurrency } from '../context/CurrencyContext';
import { CountUp } from '../components/CountUp';
import { LUXURY_EASE, ParallaxFrame } from '../components/MotionPrimitives';
import {
  DepthReveal,
  DepthStage,
  TiltCard,
} from '../components/SpatialPrimitives';
import { RoomCarousel3D } from '../components/RoomCarousel3D';
import { KandyMarquee } from '../components/KandyMarquee';
import { ShutterImage } from '../components/ShutterImage';
import { ScrollytellingSpaces } from '../components/ScrollytellingSpaces';
import { HeroBookingCard } from '../components/HeroBookingCard';

const featuredQuotes = REVIEWS.filter(
  (r) =>
    r.id === 'lars' ||
    r.id === 'rajpal' ||
    r.id === 'sophie-duclos' ||
    r.id === 'samuel'
);

export function HomePage() {
  const { formatPrice } = useCurrency();
  const minSamplePrice = Math.min(...ROOMS.map((r) => r.samplePriceUsd2Nights));
  const heroRef = useRef<HTMLElement | null>(null);
  const ratingsRef = useRef<HTMLElement | null>(null);
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Subtle scroll parallax on full-bleed Hero backdrop
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const backdropY = useTransform(heroScroll, [0, 1], [0, 46]);

  // Subtle vertical drift on the oversized 7.9 numeral
  const { scrollYProgress: ratingsScroll } = useScroll({
    target: ratingsRef,
    offset: ['start end', 'end start'],
  });
  const monumentY = useTransform(ratingsScroll, [0, 1], [22, -22]);

  function stepQuote(direction: -1 | 1) {
    setQuoteIndex(
      (current) => (current + direction + featuredQuotes.length) % featuredQuotes.length
    );
  }

  const activeQuote = featuredQuotes[quoteIndex];

  return (
    <div className="bg-page">
      {/* BAND 1 — Full-Bleed Landscape Backdrop Hero + Floating Light-Theme Booking Card */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#0D1A26] pt-24 pb-10 md:pt-28"
      >
        {/* Full-Bleed Landscape Backdrop — Crisp Kandy hills filling frame, pink sign cropped out */}
        <motion.div
          style={{ y: backdropY }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <img
            src={IMAGES.terraceView.src}
            alt="Wooded Kandy hills overlooking Deiyannewela rooftops"
            width={IMAGES.terraceView.width}
            height={IMAGES.terraceView.height}
            fetchPriority="high"
            loading="eager"
            className="h-full w-full origin-left scale-[1.24] object-cover object-[18%_62%] opacity-100 brightness-[0.94] contrast-[1.06] saturate-[1.12]"
          />
        </motion.div>

        {/* Light Directional Ceylon Indigo Scrim — keeps left text crisp while hills & sky breathe vividly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D1A26]/82 via-[#15283A]/44 to-[#0D1A26]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1A26]/52 via-transparent to-[#0D1A26]/24"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 md:px-10 lg:grid-cols-12 lg:gap-10 lg:px-12">
          {/* Left Column — High-Contrast Editorial Copy */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E0AD5B]"
            >
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, ease: LUXURY_EASE }}
                className="h-[2px] w-9 origin-left bg-[#DC7254]"
              />
              DEIYANNEWELA · KANDY 20000
            </motion.p>

            <h1 className="mt-5 font-serif text-[42px] font-normal leading-[1.06] tracking-[-0.025em] text-[#F5F1E8] sm:text-[58px] lg:text-[66px]">
              <span className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.78, delay: 0.06, ease: LUXURY_EASE }}
                >
                  A comfortable stay
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.82, delay: 0.14, ease: LUXURY_EASE }}
                >
                  in <em className="italic text-[#E0AD5B]">central Kandy.</em>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: LUXURY_EASE }}
              className="mt-5 max-w-[48ch] text-[15px] leading-[1.7] text-[#E8EEF2] drop-shadow-[0_1px_12px_rgba(13,26,38,0.82)] sm:text-[17px]"
            >
              Family-run 3-star inn on William Gopallawa Mawatha — 850 m from Kandy Railway
              Station, with private kitchenettes and free gated parking.
            </motion.p>

            {/* Subtle Inline Trust Strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: LUXURY_EASE }}
              className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-6 text-[13px] text-[#D4DBD6]"
            >
              <Link
                to="/reviews"
                className="tabular-nums underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#F4EFE8] hover:decoration-[#E0AD5B]"
              >
                <strong className="font-semibold text-[#F5F1E8]">
                  {RATINGS.bookingCom.score.toFixed(1)} / 10
                </strong>{' '}
                Booking.com
              </Link>
              <span aria-hidden="true" className="opacity-35">·</span>
              <span className="tabular-nums">
                <strong className="font-semibold text-[#F5F1E8]">9.1</strong> Staff
              </span>
              <span aria-hidden="true" className="opacity-35">·</span>
              <span className="tabular-nums">
                From{' '}
                <strong className="font-semibold text-[#F5F1E8]">
                  {formatPrice(minSamplePrice)}
                </strong>{' '}
                / 2 nights
              </span>
            </motion.div>
          </div>

          {/* Right Column — Floating Tabbed Light-Theme Booking Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: LUXURY_EASE }}
            className="lg:col-span-6"
          >
            <HeroBookingCard />
          </motion.div>
        </div>
      </section>

      {/* BAND 2 — Kinetic Scroll Marquee */}
      <KandyMarquee />

      {/* BAND 3 — Story & Asymmetric Depth Collage (`bg-sand`) */}
      <div className="theme-surface bg-sand">
        <DepthStage className="mx-auto max-w-[1360px] px-6 py-24 sm:px-10 md:py-32 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
            <DepthReveal className="lg:col-span-5">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
                <span aria-hidden="true" className="h-px w-7 bg-terracotta" />
                The House
              </p>
              <h2 className="mt-5 font-serif text-[32px] font-normal leading-[1.28] tracking-[-0.015em] text-ink sm:text-[38px]">
                Clean rooms, private kitchenettes, and a family-run 24-hour desk on Kandy’s
                main corridor.
              </h2>
              <p className="mt-6 max-w-[44ch] text-[15px] leading-[1.75] text-muted">
                Free private parking sits behind the street gate (advance reservation needed),
                with shops, bakeries, and rail connections minutes away on foot. Practical
                comfort without unnecessary resort formality.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-hairline pt-6 text-[13px] text-muted">
                <div>
                  <p className="font-semibold text-accent-emerald dark:text-gold">
                    Cash on arrival
                  </p>
                  <p className="mt-0.5 text-[12px]">No prepayment required</p>
                </div>
                <div>
                  <p className="font-semibold text-accent-emerald dark:text-gold">Free WiFi</p>
                  <p className="mt-0.5 text-[12px] tabular-nums">7.5 / 10 guest score</p>
                </div>
              </div>

              <div className="mt-9">
                <Link
                  to="/facilities"
                  className="group inline-flex items-center gap-2 text-[14px] font-semibold text-ink underline decoration-terracotta/60 underline-offset-8 transition-colors hover:text-terracotta"
                >
                  Explore all facilities
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </DepthReveal>

            <div className="relative lg:col-span-7">
              <div className="grid grid-cols-12 items-end gap-4 sm:gap-6">
                <div className="col-span-7">
                  <TiltCard maxTilt={3} sheen>
                    <ParallaxFrame
                      offset={18}
                      className="aspect-[4/3] rounded-[10px] bg-photo-mat shadow-[0_20px_42px_-26px_rgba(11,18,15,0.45)]"
                    >
                      <ShutterImage
                        src={IMAGES.lounge.src}
                        alt={IMAGES.lounge.alt}
                        width={IMAGES.lounge.width}
                        height={IMAGES.lounge.height}
                        className="h-[116%] w-full"
                        imgClassName="h-full w-full object-cover object-center contrast-[1.06] saturate-[1.08]"
                      />
                    </ParallaxFrame>
                  </TiltCard>
                </div>

                <div className="col-span-5 mb-6 sm:mb-10">
                  <TiltCard maxTilt={3.5} sheen>
                    <ParallaxFrame
                      offset={-26}
                      className="aspect-[612/785] rounded-[10px] bg-photo-mat shadow-[0_24px_48px_-24px_rgba(11,18,15,0.52)]"
                    >
                      <ShutterImage
                        src={IMAGES.exteriorFront.src}
                        alt={IMAGES.exteriorFront.alt}
                        width={IMAGES.exteriorFront.width}
                        height={IMAGES.exteriorFront.height}
                        delay={0.1}
                        className="h-[116%] w-full"
                        imgClassName="h-full w-full object-cover object-center contrast-[1.06] saturate-[1.08]"
                      />
                    </ParallaxFrame>
                  </TiltCard>
                </div>
              </div>
            </div>
          </div>
        </DepthStage>
      </div>

      {/* BAND 4 — 6-Room 3D Ring Cylinder Carousel (`bg-surface`) */}
      <RoomCarousel3D />

      {/* BAND 5 — Sticky Scrollytelling: Spaces & Kandy Access (`bg-botanical`) */}
      <ScrollytellingSpaces />

      {/* BAND 6 — Deep Hill Emerald Guest Score Monument */}
      <section
        ref={ratingsRef}
        className="theme-surface relative overflow-x-clip bg-emerald-band py-24 text-[#F5F1E8] md:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse at 12% 20%, rgba(214, 178, 101, 0.14), transparent 50%), radial-gradient(ellipse at 88% 85%, rgba(217, 126, 95, 0.12), transparent 52%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E0AD5B]">
                <span aria-hidden="true" className="h-px w-7 bg-[#E0AD5B]" />
                Guest Score
              </p>
              <motion.div
                style={{ y: monumentY }}
                className="mt-4 flex items-baseline gap-3 will-change-transform"
              >
                <span className="font-serif text-[78px] font-normal leading-none tracking-[-0.03em] text-[#F4EFE8] sm:text-[96px]">
                  <CountUp to={RATINGS.bookingCom.score} decimals={1} />
                </span>
                <span className="font-serif text-[26px] text-[#AEBCC9]">/ 10</span>
              </motion.div>
              <p className="mt-2 text-[14px] text-[#D4DCE3] tabular-nums">
                Booking.com ({RATINGS.bookingCom.reviewCount} reviews) · Google Maps{' '}
                {RATINGS.googleMaps.score.toFixed(1)}/5 ({RATINGS.googleMaps.reviewCount})
              </p>

              <div className="mt-9 space-y-5 border-t border-white/15 pt-7">
                {[
                  { label: 'Staff', score: 9.1 },
                  { label: 'Value for money', score: 8.5 },
                  { label: 'Location', score: 8.4 },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-[13px]">
                      <span className="text-[#D4DCE3]">{bar.label}</span>
                      <span className="tabular-nums font-semibold text-[#E0AD5B]">
                        {bar.score.toFixed(1)}
                      </span>
                    </div>
                    <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-white/15">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: bar.score / 10 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.85, ease: LUXURY_EASE }}
                        className="h-full origin-left rounded-full bg-[#E0AD5B]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <TiltCard maxTilt={2.5} sheen edgeGlow className="rounded-[12px]">
                <div className="min-h-[260px] rounded-[12px] border border-white/14 bg-white/[0.06] p-8 backdrop-blur-md sm:p-10">
                  <span
                    aria-hidden="true"
                    className="block font-serif text-[64px] leading-none text-[#DC7254] -mb-6"
                  >
                    “
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeQuote.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    >
                      <blockquote className="font-serif text-[23px] font-normal leading-[1.48] text-[#F4EFE8] sm:text-[29px]">
                        {activeQuote.quote}
                      </blockquote>
                      <p className="mt-8 text-[13px] text-[#D4DCE3]">
                        <span className="font-semibold text-[#F4EFE8]">
                          {activeQuote.author}
                        </span>
                        {activeQuote.country ? ` · ${activeQuote.country}` : ''} ·{' '}
                        <span className="text-[#E0AD5B]">
                          {activeQuote.source}
                          {activeQuote.ratingLabel ? ` (${activeQuote.ratingLabel})` : ''}
                        </span>{' '}
                        · {activeQuote.dateLabel}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </TiltCard>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => stepQuote(-1)}
                    aria-label="Previous guest quote"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 text-[#F4EFE8] transition-colors hover:border-[#E0AD5B] hover:bg-[#E0AD5B] hover:text-[#0D151E]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepQuote(1)}
                    aria-label="Next guest quote"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 text-[#F4EFE8] transition-colors hover:border-[#E0AD5B] hover:bg-[#E0AD5B] hover:text-[#0D151E]"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <div className="ml-2 flex items-center gap-1.5">
                    {featuredQuotes.map((q, i) => (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setQuoteIndex(i)}
                        aria-label={`Show quote from ${q.author}`}
                        className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                          i === quoteIndex ? 'w-6 bg-[#E0AD5B]' : 'w-1.5 bg-white/30'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <Link
                  to="/reviews"
                  className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#E0AD5B] transition-colors hover:text-[#F4EFE8]"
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
