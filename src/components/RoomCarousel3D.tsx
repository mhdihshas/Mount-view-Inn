import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ROOMS, SAMPLE_RATE_WINDOW, type Room } from '../data/hotel';
import { useCurrency } from '../context/CurrencyContext';
import { KandyContourArt } from './KandyContourArt';
import { LUXURY_EASE } from './MotionPrimitives';

const PANEL_COUNT = ROOMS.length; // 6
const STEP_ANGLE = 360 / PANEL_COUNT; // 60 deg

function getRoomBadges(room: Room): { label: string; className: string }[] {
  const badges: { label: string; className: string }[] = [];

  if (room.hasAC === true) {
    badges.push({
      label: 'A/C Included',
      className: 'bg-[#224B68] text-[#FAF6F0] dark:bg-[#4C8AB5] dark:text-[#0D151E]',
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

function normalizeActiveIndex(step: number): number {
  return ((step % PANEL_COUNT) + PANEL_COUNT) % PANEL_COUNT;
}

function getSignedDelta(roomIndex: number, activeIndex: number): number {
  let delta = roomIndex - activeIndex;
  if (delta > PANEL_COUNT / 2) delta -= PANEL_COUNT;
  if (delta < -PANEL_COUNT / 2) delta += PANEL_COUNT;
  return delta;
}

function RoomFrontCard({
  room,
  isActive,
  isFlank,
  formatPrice,
  onSelectInactive,
  eagerImage,
}: {
  room: Room;
  isActive: boolean;
  isFlank?: boolean;
  formatPrice: (usd: number) => string;
  onSelectInactive?: () => void;
  eagerImage?: boolean;
}) {
  const badges = getRoomBadges(room);

  return (
    <article
      data-cursor={isActive ? 'VIEW' : undefined}
      onClick={!isActive && onSelectInactive ? onSelectInactive : undefined}
      className={`group relative flex h-full w-full flex-col rounded-[14px] border bg-surface transition-[border-color,box-shadow] duration-300 ${
        isActive
          ? 'border-[#224B68]/45 shadow-[0_24px_48px_-22px_rgba(11,18,25,0.44)] dark:border-[#E0AD5B]/55 dark:shadow-[0_28px_54px_-20px_rgba(0,0,0,0.75)]'
          : 'cursor-pointer border-hairline shadow-[0_14px_28px_-20px_rgba(11,18,25,0.28)] dark:shadow-[0_16px_32px_-18px_rgba(0,0,0,0.58)]'
      }`}
    >
      {/* Edge-to-edge 4:3 Photo Frame — inner overflow-hidden so face root never breaks Chrome backface-visibility */}
      {isActive ? (
        <Link
          to={`/rooms/${room.slug}`}
          className="relative block aspect-[4/3] w-full shrink-0 overflow-hidden rounded-t-[13px] bg-photo-mat"
          tabIndex={0}
        >
          <img
            src={room.image.src}
            alt={room.image.alt}
            width={room.image.width}
            height={room.image.height}
            loading={eagerImage ? 'eager' : 'lazy'}
            draggable={false}
            className="h-full w-full select-none object-cover object-center contrast-[1.05] saturate-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>
      ) : (
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-t-[13px] bg-photo-mat">
          <img
            src={room.image.src}
            alt={room.image.alt}
            width={room.image.width}
            height={room.image.height}
            loading={eagerImage ? 'eager' : 'lazy'}
            draggable={false}
            className="h-full w-full select-none object-cover object-center contrast-[1.04] saturate-[1.04]"
          />
        </div>
      )}

      {/* Card Body with aligned bottom footer row */}
      <div className="flex flex-1 flex-col p-4">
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

        <div className="mt-2.5 flex items-baseline justify-between gap-3 border-b border-hairline pb-3">
          <h3 className="font-serif text-[18px] font-medium leading-snug text-ink">
            {isActive ? (
              <Link
                to={`/rooms/${room.slug}`}
                className="transition-colors hover:text-terracotta"
              >
                {room.name}
              </Link>
            ) : (
              <span>{room.name}</span>
            )}
          </h3>
          <span className="shrink-0 font-serif text-[18px] font-medium tabular-nums text-accent-emerald dark:text-gold">
            {formatPrice(room.samplePriceUsd2Nights)}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-2.5 text-[12.5px] text-muted">
          <p className="tabular-nums">
            {room.maxGuests} {room.maxGuests === 1 ? 'guest' : 'guests'} ·{' '}
            {room.sizeSqm ? `${room.sizeSqm} m²` : 'Size unlisted'}
          </p>
          {isActive ? (
            <Link
              to={`/rooms/${room.slug}`}
              className="inline-flex shrink-0 items-center gap-1 font-semibold text-ink transition-colors group-hover:text-terracotta"
              aria-label={`View ${room.name}`}
            >
              View room
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          ) : (
            <span className="inline-flex shrink-0 items-center gap-1 font-medium text-muted">
              Focus
            </span>
          )}
        </div>
      </div>

      {/* Depth dimming scrim INSIDE front face (keeps parent preserve-3d slot at opacity: 1) */}
      {!isActive && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-[13px] transition-colors duration-300 ${
            isFlank
              ? 'bg-[var(--bg-surface)]/25'
              : 'bg-[var(--bg-surface)]/55'
          }`}
        />
      )}
    </article>
  );
}

function RoomRearShell({ index }: { index: number }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col items-center justify-center rounded-[14px] border border-[#162636]/14 bg-[#EAE0D2] text-[#A64329]/70 shadow-[0_18px_36px_-22px_rgba(11,18,25,0.24)] dark:border-[#E0AD5B]/22 dark:bg-[#172736] dark:text-[#E0AD5B]/70 dark:shadow-[0_22px_40px_-22px_rgba(0,0,0,0.62)]"
    >
      {/* Minimal Architectural Roofline Mark */}
      <svg
        width="44"
        height="24"
        viewBox="0 0 44 24"
        fill="none"
        className="mb-3 opacity-60"
      >
        <path
          d="M3 19L22 5L41 19"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 19L22 10.5L33 19"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.55"
        />
      </svg>
      <span className="font-serif text-[32px] font-normal tracking-[0.06em] tabular-nums opacity-60">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] opacity-50">
        Mount View Inn
      </span>
    </div>
  );
}

export function RoomCarousel3D() {
  const { formatPrice, formatRateNote } = useCurrency();
  const rateNote = formatRateNote();
  const prefersReduced = useReducedMotion();

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const pointerDragged = useRef(false);

  const [stepIndex, setStepIndex] = useState(0);
  const [viewportMode, setViewportMode] = useState<'mobile' | 'tablet' | 'desktop'>(() => {
    if (typeof window === 'undefined') return 'desktop';
    if (window.innerWidth >= 1024) return 'desktop';
    if (window.innerWidth >= 768) return 'tablet';
    return 'mobile';
  });

  useEffect(() => {
    const el = sectionRef.current;
    const updateMode = () => {
      const w = window.innerWidth;
      if (w >= 1024) setViewportMode('desktop');
      else if (w >= 768) setViewportMode('tablet');
      else setViewportMode('mobile');
    };
    updateMode();
    const ro = typeof ResizeObserver !== 'undefined' && el ? new ResizeObserver(updateMode) : null;
    if (ro && el) ro.observe(el);
    window.addEventListener('resize', updateMode);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateMode);
    };
  }, []);

  const activeIndex = normalizeActiveIndex(stepIndex);

  // Cylinder geometry: wider breathing room & zero card overlap on both tablet & desktop
  // Chord at 60° = 2 * R * sin(30°) = R
  const cardW = viewportMode === 'desktop' ? 320 : 280;
  const cardH = viewportMode === 'desktop' ? 385 : 365;
  const radius = viewportMode === 'desktop' ? 470 : 365;
  const perspectivePx = viewportMode === 'desktop' ? 1850 : 1600;
  // Front card visual scale at z = +radius: P / (P - R)
  const frontVisualHeight = Math.ceil(cardH * (perspectivePx / (perspectivePx - radius)));
  const stageHeight = frontVisualHeight + 64;

  function stepBy(delta: number) {
    setStepIndex((prev) => prev + delta);
  }

  function jumpToRoom(targetRoomIndex: number) {
    const delta = getSignedDelta(targetRoomIndex, activeIndex);
    if (delta !== 0) {
      setStepIndex((prev) => prev + delta);
    }
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepBy(1);
    }
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    pointerStartX.current = event.clientX;
    pointerDragged.current = false;
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (pointerStartX.current === null) return;
    if (Math.abs(event.clientX - pointerStartX.current) > 10) {
      pointerDragged.current = true;
    }
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (pointerStartX.current === null) return;
    const dx = event.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) >= 48) {
      stepBy(dx < 0 ? 1 : -1);
    }
    window.setTimeout(() => {
      pointerDragged.current = false;
    }, 0);
  }

  const arrowBtnClass =
    'inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[#162636] bg-white text-[#162636] shadow-lg transition-all duration-200 hover:scale-105 hover:bg-[#162636] hover:text-[#FAF6F0] md:h-12 md:w-12 dark:border-[#E0AD5B] dark:bg-[#192D40] dark:text-[#E0AD5B] dark:hover:bg-[#E0AD5B] dark:hover:text-[#0D151E]';

  return (
    <section
      ref={sectionRef}
      id="rooms-carousel"
      className="theme-surface relative scroll-mt-28 overflow-x-clip border-y border-hairline bg-surface pt-24 pb-20 md:pt-28 md:pb-24"
    >
      {/* Subtle Kandy topographic contour art backdrop */}
      <KandyContourArt className="absolute inset-0 h-full w-full text-[#162636] opacity-[0.06] dark:text-[#E0AD5B] dark:opacity-[0.09]" />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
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

        {/* Interactive Stage */}
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Six room categories at Mount View Inn"
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerStartX.current = null;
          }}
          className="relative mt-10 outline-none focus-visible:rounded-[14px] md:mt-14"
        >
          {/* Left / Right Circular Navigation Arrows */}
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous room"
            data-cursor="PREV"
            className={`${arrowBtnClass} absolute top-[44%] left-1 z-30 -translate-y-1/2 md:left-0 lg:left-2`}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next room"
            data-cursor="NEXT"
            className={`${arrowBtnClass} absolute top-[44%] right-1 z-30 -translate-y-1/2 md:right-0 lg:right-2`}
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {prefersReduced ? (
            /* Reduced-motion flat accessible fade stepper */
            <div className="mx-auto max-w-[380px] px-8 py-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={ROOMS[activeIndex].slug}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: LUXURY_EASE }}
                  style={{ minHeight: `${cardH}px` }}
                >
                  <RoomFrontCard
                    room={ROOMS[activeIndex]}
                    isActive
                    formatPrice={formatPrice}
                    eagerImage
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          ) : viewportMode === 'mobile' ? (
            /* Mobile (< 768px): Touch-friendly 3D coverflow deck */
            <div
              className="relative mx-auto flex items-center justify-center overflow-x-clip py-6"
              style={{
                height: '440px',
                perspective: '1100px',
                touchAction: 'pan-y',
              }}
            >
              {ROOMS.map((room, idx) => {
                const delta = getSignedDelta(idx, activeIndex);
                const absDelta = Math.abs(delta);
                const isActive = delta === 0;
                const isVisible = absDelta <= 1;

                const translateX = delta * 58;
                const translateZ = isActive ? 0 : -110;
                const rotateY = delta * -18;
                const scale = isActive ? 1 : 0.86;
                const opacity = isActive ? 1 : isVisible ? 0.56 : 0;

                return (
                  <motion.div
                    key={room.slug}
                    initial={false}
                    animate={{
                      x: `${translateX}%`,
                      z: translateZ,
                      rotateY,
                      scale,
                      opacity,
                    }}
                    transition={{ type: 'spring', stiffness: 170, damping: 26, mass: 0.9 }}
                    style={{
                      width: 'min(80vw, 315px)',
                      height: '395px',
                      zIndex: isActive ? 20 : isVisible ? 10 : 1,
                      transformStyle: 'preserve-3d',
                    }}
                    className={`absolute ${
                      isActive
                        ? 'pointer-events-auto'
                        : isVisible
                          ? 'pointer-events-auto'
                          : 'pointer-events-none'
                    }`}
                  >
                    <RoomFrontCard
                      room={room}
                      isActive={isActive}
                      formatPrice={formatPrice}
                      eagerImage={absDelta <= 1}
                      onSelectInactive={() => {
                        if (!pointerDragged.current) jumpToRoom(idx);
                      }}
                    />
                  </motion.div>
                );
              })}
            </div>
          ) : (
            /* Desktop & Tablet (>= 768px): True 6-Panel CSS 3D Cylindrical Ring */
            <div
              className="relative mx-auto flex cursor-grab items-center justify-center select-none active:cursor-grabbing"
              style={{
                height: `${stageHeight}px`,
                perspective: `${perspectivePx}px`,
                perspectiveOrigin: '50% 44%',
                overflow: 'visible',
              }}
            >
              {/* Amphitheater tilt container (gentler -3deg so front card stays high & clear) */}
              <div
                style={{
                  transform: 'rotateX(-3deg)',
                  transformStyle: 'preserve-3d',
                  width: `${cardW}px`,
                  height: `${cardH}px`,
                  position: 'relative',
                  overflow: 'visible',
                }}
              >
                {/* Unbounded rotating cylinder — MUST keep opacity: 1 & overflow: visible */}
                <motion.div
                  initial={false}
                  animate={{ rotateY: -stepIndex * STEP_ANGLE }}
                  transition={{
                    type: 'spring',
                    stiffness: 150,
                    damping: 24,
                    mass: 0.9,
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    position: 'relative',
                    transformStyle: 'preserve-3d',
                    overflow: 'visible',
                    opacity: 1,
                  }}
                >
                  {ROOMS.map((room, idx) => {
                    const delta = getSignedDelta(idx, activeIndex);
                    const absDelta = Math.abs(delta);
                    const isActive = delta === 0;
                    const isFlank = absDelta === 1;
                    const angle = idx * STEP_ANGLE;

                    return (
                      <div
                        key={room.slug}
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: `${cardW}px`,
                          height: `${cardH}px`,
                          transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                          transformStyle: 'preserve-3d',
                          overflow: 'visible',
                          opacity: 1,
                        }}
                        className={
                          isActive || isFlank ? 'pointer-events-auto' : 'pointer-events-none'
                        }
                      >
                        {/* Front Room Card Face — opaque + backface hidden */}
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                            transform: 'translateZ(1px)',
                          }}
                        >
                          <RoomFrontCard
                            room={room}
                            isActive={isActive}
                            isFlank={isFlank}
                            formatPrice={formatPrice}
                            eagerImage
                            onSelectInactive={() => {
                              if (!pointerDragged.current) jumpToRoom(idx);
                            }}
                          />
                        </div>

                        {/* Rear Architectural Shell Face — opaque + backface hidden */}
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                            transform: 'rotateY(180deg) translateZ(1px)',
                          }}
                        >
                          <RoomRearShell index={idx} />
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Progress Counter Pill + Dots + Compare Link */}
        <div className="relative z-20 mt-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-center md:mt-16">
          <div className="flex flex-wrap items-center gap-4">
            <span className="rounded-full border border-hairline bg-sand px-3 py-1 text-[11px] font-semibold tabular-nums text-ink">
              {String(activeIndex + 1).padStart(2, '0')} / {String(PANEL_COUNT).padStart(2, '0')}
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
                    onClick={() => jumpToRoom(idx)}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-7 bg-[#A64329] dark:bg-[#E0AD5B]'
                        : 'w-2 bg-hairline hover:bg-accent-emerald/60'
                    }`}
                  />
                );
              })}
            </div>
            <span className="text-[12px] font-medium text-muted">
              <span className="md:hidden">Swipe to browse</span>
              <span className="hidden md:inline">Drag or use arrows</span>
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
