import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ROOMS, SAMPLE_RATE_WINDOW, type Room } from '../data/hotel';
import { useCurrency } from '../context/CurrencyContext';
import { TiltCard } from './SpatialPrimitives';

function getRoomBadges(room: Room): { label: string; className: string }[] {
  const badges: { label: string; className: string }[] = [];

  if (room.hasAC === true) {
    badges.push({
      label: 'A/C Included',
      className: 'bg-[#17523B] text-[#F5F1E8] dark:bg-[#2F8662] dark:text-[#F5F1E8]',
    });
  } else {
    badges.push({
      label: 'Confirm A/C',
      className: 'bg-[var(--badge-amber-bg)] text-[var(--badge-amber-fg)]',
    });
  }

  if (room.hasBalcony) {
    badges.push({
      label: 'Balcony',
      className: 'bg-[var(--badge-terracotta-bg)] text-[var(--badge-terracotta-fg)]',
    });
  } else if (room.slug === 'budget-single-room') {
    badges.push({
      label: 'Budget Pick',
      className: 'bg-[var(--badge-gold-bg)] text-[var(--badge-gold-fg)]',
    });
  }

  return badges.slice(0, 2);
}

export function SpatialRoomArc() {
  const { formatPrice, formatRateNote } = useCurrency();
  const rateNote = formatRateNote();
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const applyArcTransforms = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    setCanPrev(scroller.scrollLeft > 12);
    setCanNext(scroller.scrollLeft < maxScroll - 12);

    const isDesktop = window.innerWidth >= 768 && !prefersReduced;
    const scrollerRect = scroller.getBoundingClientRect();
    const centerX = scrollerRect.left + scrollerRect.width / 2;

    let closestIdx = 0;
    let closestDist = Infinity;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const cardCenterX = rect.left + rect.width / 2;
      const dist = Math.abs(cardCenterX - centerX);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }

      if (!isDesktop) {
        card.style.transform = '';
        card.style.opacity = '';
        return;
      }

      const normalized = Math.max(
        -1.25,
        Math.min(1.25, (cardCenterX - centerX) / (scrollerRect.width * 0.5))
      );

      const rotateY = Math.max(-10, Math.min(10, -normalized * 9));
      const scale = 1 - Math.min(0.07, Math.abs(normalized) * 0.06);
      const opacity = 1 - Math.min(0.24, Math.abs(normalized) * 0.2);

      card.style.transform = `perspective(1200px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      card.style.opacity = opacity.toFixed(3);
    });

    setActiveIndex(closestIdx);
  }, [prefersReduced]);

  const scheduleUpdate = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      applyArcTransforms();
    });
  }, [applyArcTransforms]);

  useEffect(() => {
    applyArcTransforms();
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.removeEventListener('resize', scheduleUpdate);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [applyArcTransforms, scheduleUpdate]);

  function scrollByOneCard(direction: -1 | 1) {
    const scroller = scrollerRef.current;
    const firstCard = cardRefs.current[0];
    if (!scroller || !firstCard) return;
    const cardWidth = firstCard.getBoundingClientRect().width + 28;
    scroller.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
  }

  function scrollToIndex(idx: number) {
    const target = cardRefs.current[idx];
    if (!target || !scrollerRef.current) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }

  return (
    <section className="theme-surface overflow-x-clip border-y border-hairline bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        <div className="max-w-[600px]">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
            <span aria-hidden="true" className="h-px w-7 bg-terracotta" />
            Accommodations
          </p>
          <h2 className="mt-3 font-serif text-[34px] font-normal leading-tight tracking-[-0.02em] text-ink sm:text-[44px]">
            Six room categories
          </h2>
          <p className="mt-2.5 text-[14px] text-muted tabular-nums">
            Sample 2-night rates ({SAMPLE_RATE_WINDOW.shortRangeLabel}), taxes & charges
            included. Rates vary by dates.
            {rateNote && (
              <span className="mt-1 block text-[12px] text-accent-emerald dark:text-gold">
                {rateNote}
              </span>
            )}
          </p>
        </div>

        {/* Relative track wrapper with unmistakable LEFT & RIGHT side arrows */}
        <div className="relative mt-12 md:px-8 lg:px-10">
          <button
            type="button"
            onClick={() => scrollByOneCard(-1)}
            disabled={!canPrev}
            aria-label="Previous room"
            data-cursor="PREV"
            className={`absolute top-[37%] left-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 shadow-lg transition-all duration-200 md:left-0 md:h-12 md:w-12 lg:-left-2 ${
              canPrev
                ? 'border-[#133A2B] bg-white text-[#133A2B] hover:scale-105 hover:bg-[#133A2B] hover:text-[#FBF8F3] dark:border-[#D4B062] dark:bg-[#183B2D] dark:text-[#D4B062] dark:hover:bg-[#D4B062] dark:hover:text-[#0B110E]'
                : 'pointer-events-none border-[#133A2B]/60 bg-white text-[#133A2B]/70 opacity-50 dark:border-[#D4B062]/55 dark:bg-[#183B2D] dark:text-[#D4B062]/75'
            }`}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollByOneCard(1)}
            disabled={!canNext}
            aria-label="Next room"
            data-cursor="NEXT"
            className={`absolute top-[37%] right-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 shadow-lg transition-all duration-200 md:right-0 md:h-12 md:w-12 lg:-right-2 ${
              canNext
                ? 'border-[#133A2B] bg-white text-[#133A2B] hover:scale-105 hover:bg-[#133A2B] hover:text-[#FBF8F3] dark:border-[#D4B062] dark:bg-[#183B2D] dark:text-[#D4B062] dark:hover:bg-[#D4B062] dark:hover:text-[#0B110E]'
                : 'pointer-events-none border-[#133A2B]/60 bg-white text-[#133A2B]/70 opacity-50 dark:border-[#D4B062]/55 dark:bg-[#183B2D] dark:text-[#D4B062]/75'
            }`}
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            ref={scrollerRef}
            onScroll={scheduleUpdate}
            className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto px-1 py-4 sm:gap-7"
          >
            {ROOMS.map((room, idx) => {
              const badges = getRoomBadges(room);
              return (
                <div
                  key={room.slug}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="w-[84vw] max-w-[420px] shrink-0 snap-center transition-opacity duration-200 will-change-transform sm:w-[46vw] lg:w-[31%]"
                >
                  <TiltCard maxTilt={3.5} sheen className="h-full">
                    <article className="group flex h-full flex-col" data-cursor="VIEW">
                      <Link
                        to={`/rooms/${room.slug}`}
                        className="block aspect-[4/3] overflow-hidden rounded-[6px] bg-photo-mat shadow-[0_18px_36px_-24px_rgba(11,18,15,0.45)]"
                      >
                        <img
                          src={room.image.src}
                          alt={room.image.alt}
                          width={room.image.width}
                          height={room.image.height}
                          loading={idx < 3 ? 'eager' : 'lazy'}
                          className="h-full w-full object-cover object-center contrast-[1.05] saturate-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {badges.map((badge) => (
                            <span
                              key={badge.label}
                              className={`rounded-[2px] px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.02em] ${badge.className}`}
                            >
                              {badge.label}
                            </span>
                          ))}
                        </div>

                        <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-hairline pb-3.5">
                          <h3 className="font-serif text-[21px] font-medium leading-snug text-ink">
                            <Link
                              to={`/rooms/${room.slug}`}
                              className="transition-colors hover:text-terracotta"
                            >
                              {room.name}
                            </Link>
                          </h3>
                          <span className="shrink-0 font-serif text-[20px] font-medium tabular-nums text-accent-emerald dark:text-gold">
                            {formatPrice(room.samplePriceUsd2Nights)}
                          </span>
                        </div>

                        <div className="mt-auto flex items-center justify-between gap-4 pt-3 text-[13px] text-muted">
                          <p className="tabular-nums">
                            {room.maxGuests} {room.maxGuests === 1 ? 'guest' : 'guests'} ·{' '}
                            {room.sizeSqm ? `${room.sizeSqm} m²` : 'Size unlisted'}
                          </p>
                          <Link
                            to={`/rooms/${room.slug}`}
                            className="inline-flex shrink-0 items-center gap-1 font-medium text-ink transition-colors group-hover:text-terracotta"
                            aria-label={`View ${room.name}`}
                          >
                            View room
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Progress Counter Pill + Dots + Compare Link */}
        <div className="mt-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <span className="rounded-full border border-hairline bg-sand px-3 py-1 text-[11px] font-semibold tabular-nums text-ink">
              {String(activeIndex + 1).padStart(2, '0')} / {String(ROOMS.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2" role="tablist" aria-label="Jump to room">
              {ROOMS.map((room, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={room.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${room.name}`}
                    onClick={() => scrollToIndex(idx)}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-7 bg-terracotta'
                        : 'w-2 bg-hairline hover:bg-accent-emerald/60'
                    }`}
                  />
                );
              })}
            </div>
            <span className="text-[12px] font-medium text-muted">
              6 rooms · Use arrows or swipe
            </span>
          </div>

          <Link
            to="/rooms"
            className="group inline-flex shrink-0 items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-accent-emerald transition-colors hover:text-terracotta dark:text-gold"
          >
            Compare all 6 rooms
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
