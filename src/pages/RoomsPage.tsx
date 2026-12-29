import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { ROOMS, SAMPLE_RATE_WINDOW, type Room } from '../data/hotel';
import { useBookingDrawer } from '../context/BookingDrawerContext';
import { useCurrency } from '../context/CurrencyContext';
import { PageHeaderBand } from '../components/PageHeaderBand';
import { LUXURY_EASE } from '../components/MotionPrimitives';
import { TiltCard } from '../components/SpatialPrimitives';

type FilterId = 'all' | 'ac' | 'balcony' | 'family' | 'budget';

interface FilterTab {
  id: FilterId;
  label: string;
  predicate: (room: Room) => boolean;
}

const FILTER_TABS: FilterTab[] = [
  { id: 'all', label: 'All (6)', predicate: () => true },
  { id: 'ac', label: 'Air-Conditioned', predicate: (room) => room.hasAC === true },
  { id: 'balcony', label: 'With Balcony', predicate: (room) => room.hasBalcony },
  { id: 'family', label: 'Family & Groups (3+)', predicate: (room) => room.maxGuests >= 3 },
  { id: 'budget', label: 'Budget', predicate: (room) => room.samplePriceUsd2Nights <= 30 },
];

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

export function RoomsPage() {
  const { currency, formatPrice, formatRateNote } = useCurrency();
  const rateNote = formatRateNote();
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const { openDrawer } = useBookingDrawer();

  const filteredRooms = useMemo(() => {
    const tab = FILTER_TABS.find((t) => t.id === activeFilter) ?? FILTER_TABS[0];
    return ROOMS.filter(tab.predicate);
  }, [activeFilter]);

  return (
    <div className="bg-page">
      <PageHeaderBand
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Rooms' }]}
        title="Rooms & Sample Rates"
        subtitle="Six listed room categories, each with a private kitchen, ensuite bathroom, and free WiFi. Air conditioning is confirmed only on the two categories marked A/C Included."
        aside={
          <div className="border-l-2 border-[#E0AD5B] pl-4 text-[13px] leading-relaxed text-[#D4DCE3] lg:max-w-[34ch]">
            <p className="font-semibold text-[#F4EFE8]">Sample rate reference</p>
            <p className="mt-0.5 tabular-nums">
              {SAMPLE_RATE_WINDOW.shortRangeLabel} · 2 nights · taxes & charges included · rates vary by dates
            </p>
            {rateNote && (
              <p className="mt-1 text-[12px] text-[#E0AD5B]">{rateNote}</p>
            )}
          </div>
        }
      >
        <div
          role="tablist"
          aria-label="Filter rooms by category"
          className="flex flex-wrap gap-6 border-t border-white/15 pt-6"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative cursor-pointer pb-2 text-[13px] font-medium tracking-[0.02em] transition-colors ${
                  isActive ? 'text-[#F5F1E8]' : 'text-[#B9C6BE] hover:text-[#F5F1E8]'
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="rooms-filter-line"
                    transition={{ duration: 0.3, ease: LUXURY_EASE }}
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#DC7254]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </PageHeaderBand>

      {/* Room Grid */}
      <section className="mx-auto max-w-[1360px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 text-[13px] text-muted">
          <p className="tabular-nums">
            Showing {filteredRooms.length} of {ROOMS.length} room categories
          </p>
          <button
            type="button"
            onClick={openDrawer}
            className="cursor-pointer font-semibold text-terracotta underline decoration-terracotta/50 underline-offset-4 transition-colors hover:decoration-terracotta"
          >
            Check live dates
          </button>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredRooms.map((room, index) => {
              const badges = getRoomBadges(room);
              return (
                <motion.article
                  key={room.slug}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.38, ease: LUXURY_EASE }}
                  className="group flex flex-col"
                  data-cursor="VIEW"
                >
                  <TiltCard maxTilt={4} sheen className="rounded-[8px]">
                    <Link
                      to={`/rooms/${room.slug}`}
                      className="block aspect-[4/3] overflow-hidden rounded-[8px] bg-photo-mat shadow-[0_14px_30px_-20px_rgba(11,18,15,0.4)]"
                    >
                      <img
                        src={room.image.src}
                        alt={room.image.alt}
                        width={room.image.width}
                        height={room.image.height}
                        loading={index < 3 ? 'eager' : 'lazy'}
                        className="h-full w-full object-cover object-center contrast-[1.05] saturate-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </Link>
                  </TiltCard>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {badges.map((badge) => (
                      <span
                        key={badge.label}
                        className={`rounded-[2px] px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.02em] ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-hairline pb-4">
                    <h2 className="font-serif text-[23px] font-medium leading-snug text-ink">
                      <Link
                        to={`/rooms/${room.slug}`}
                        className="transition-colors hover:text-terracotta"
                      >
                        {room.name}
                      </Link>
                    </h2>
                    <span className="shrink-0 font-serif text-[22px] font-medium leading-none text-accent-emerald tabular-nums dark:text-gold">
                      {formatPrice(room.samplePriceUsd2Nights)}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px] text-muted">
                    <p className="tabular-nums">
                      {room.bedConfig} · Max {room.maxGuests}
                    </p>
                    <p className="tabular-nums">
                      ~{formatPrice(room.samplePricePerNightUsd)}/night
                    </p>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[13px]">
                    <p className="tabular-nums text-muted">
                      {room.sizeSqm ? `${room.sizeSqm} m²` : 'Not specified'}
                      {room.hasBalcony ? ' · Balcony' : ''}
                    </p>

                    <Link
                      to={`/rooms/${room.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-ink transition-colors group-hover:text-terracotta"
                    >
                      View room
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Warm Sand Comparison Table & Policy Band */}
      <section className="theme-surface border-t border-hairline bg-sand py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-[60ch]">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
              <span aria-hidden="true" className="h-px w-7 bg-terracotta" />
              Side by Side
            </p>
            <h2 className="mt-3 font-serif text-[32px] font-normal leading-tight text-ink sm:text-[38px]">
              Room comparison
            </h2>
            <p className="mt-2.5 text-[14px] text-muted">
              Scroll horizontally on smaller screens to compare all six room categories.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-[2px] border border-hairline bg-surface">
            <table className="w-full min-w-[920px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="bg-emerald-band text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F5F1E8]">
                  <th scope="col" className="sticky left-0 z-10 bg-emerald-band px-4 py-4">
                    Room Type
                  </th>
                  <th scope="col" className="px-4 py-4">Guests</th>
                  <th scope="col" className="px-4 py-4">Beds</th>
                  <th scope="col" className="px-4 py-4">Size</th>
                  <th scope="col" className="px-4 py-4">A/C</th>
                  <th scope="col" className="px-4 py-4">Balcony</th>
                  <th scope="col" className="px-4 py-4">Private Kitchen</th>
                  <th scope="col" className="px-4 py-4 text-right">
                    2-night {currency}
                  </th>
                  <th scope="col" className="px-4 py-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {ROOMS.map((room, rowIdx) => (
                  <tr
                    key={room.slug}
                    className={`transition-colors hover:bg-botanical/40 ${
                      rowIdx % 2 === 1 ? 'bg-page/60' : 'bg-surface'
                    }`}
                  >
                    <th
                      scope="row"
                      className={`sticky left-0 z-10 px-4 py-4 font-serif text-[16px] font-medium text-ink ${
                        rowIdx % 2 === 1 ? 'bg-page' : 'bg-surface'
                      }`}
                    >
                      <Link
                        to={`/rooms/${room.slug}`}
                        className="transition-colors hover:text-terracotta"
                      >
                        {room.name}
                      </Link>
                    </th>
                    <td className="px-4 py-4 tabular-nums text-ink">{room.maxGuests}</td>
                    <td className="px-4 py-4 text-muted">{room.bedConfig}</td>
                    <td className="px-4 py-4 tabular-nums text-ink">
                      {room.sizeSqm ? `${room.sizeSqm} m²` : 'Not specified'}
                    </td>
                    <td className="px-4 py-4">
                      {room.hasAC === true ? (
                        <span className="inline-flex items-center gap-1 rounded-[2px] bg-[#224B68] px-2 py-0.5 text-[11px] font-semibold text-[#FAF6F0] dark:bg-[#4C8AB5] dark:text-[#0D151E]">
                          <Check className="h-3 w-3" aria-hidden="true" />
                          A/C Included
                        </span>
                      ) : (
                        <span className="inline-flex rounded-[2px] bg-[var(--badge-amber-bg)] px-2 py-0.5 text-[11px] font-semibold text-[var(--badge-amber-fg)]">
                          Confirm A/C
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-ink">{room.hasBalcony ? 'Yes' : '—'}</td>
                    <td className="px-4 py-4 font-medium text-accent-emerald dark:text-gold">
                      Yes
                    </td>
                    <td className="px-4 py-4 text-right font-serif text-[18px] font-medium tabular-nums text-accent-emerald dark:text-gold">
                      {formatPrice(room.samplePriceUsd2Nights)}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <Link
                        to={`/rooms/${room.slug}`}
                        className="whitespace-nowrap font-semibold text-terracotta underline decoration-terracotta/50 underline-offset-4 transition-colors hover:decoration-terracotta"
                      >
                        View room
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="border-t-2 border-accent-emerald pt-4">
              <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.1em] text-ink">
                Cash only
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                Pay directly at the property on arrival. No prepayment or credit card is
                required on listed Booking.com sample rates.
              </p>
            </div>
            <div className="border-t-2 border-terracotta pt-4">
              <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.1em] text-ink">
                No cots / extra beds
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                Children of any age are welcome, though cots and extra beds are not available in
                any room category.
              </p>
            </div>
            <div className="border-t-2 border-gold pt-4">
              <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.1em] text-ink">
                Check A/C per room
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                Only Double Room (Air-Conditioned) and Family Room confirm A/C in the room
                table. Confirm before booking the other four categories.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
