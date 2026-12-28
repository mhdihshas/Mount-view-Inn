import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import {
  ROOMS,
  SAMPLE_RATE_WINDOW,
  type Room,
} from '../data/hotel';
import { useBookingDrawer } from '../context/BookingDrawerContext';
import { PageHeaderBand } from '../components/PageHeaderBand';
import { LUXURY_EASE } from '../components/MotionPrimitives';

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

export function RoomsPage() {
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
        subtitle="Six listed room categories, each with a private kitchen, ensuite bathroom, and free WiFi. Air conditioning is confirmed only on the two categories marked A/C included."
        aside={
          <div className="border-l border-gold/60 pl-4 text-[13px] leading-relaxed text-muted lg:max-w-[34ch]">
            <p className="font-medium text-ink">Sample rate reference</p>
            <p className="mt-0.5 tabular-nums">
              {SAMPLE_RATE_WINDOW.shortRangeLabel} · 2 nights · taxes & charges included · rates vary by dates
            </p>
          </div>
        }
      >
        <div
          role="tablist"
          aria-label="Filter rooms by category"
          className="flex flex-wrap gap-6 border-t border-hairline pt-6"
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
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="rooms-filter-line"
                    transition={{ duration: 0.3, ease: LUXURY_EASE }}
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-px bg-gold"
                  />
                )}
              </button>
            );
          })}
        </div>
      </PageHeaderBand>

      {/* Borderless Editorial Room Grid */}
      <section className="mx-auto max-w-[1360px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 text-[13px] text-muted">
          <p className="tabular-nums">
            Showing {filteredRooms.length} of {ROOMS.length} room categories
          </p>
          <button
            type="button"
            onClick={openDrawer}
            className="cursor-pointer font-medium text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:decoration-gold"
          >
            Check live dates
          </button>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredRooms.map((room, index) => {
              const isPortrait = room.image.orientation === 'portrait';

              return (
                <motion.article
                  key={room.slug}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.38, ease: LUXURY_EASE }}
                  className="group flex flex-col"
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
                      loading={index < 3 ? 'eager' : 'lazy'}
                      className={`h-full w-full contrast-[1.04] brightness-[0.95] transition-transform duration-700 ease-out group-hover:scale-[1.04] dark:brightness-[0.88] ${
                        isPortrait ? 'object-contain' : 'object-cover object-center'
                      }`}
                    />
                  </Link>

                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-hairline pb-4">
                    <h2 className="font-serif text-[23px] font-normal leading-snug text-ink">
                      <Link
                        to={`/rooms/${room.slug}`}
                        className="transition-colors hover:text-gold"
                      >
                        {room.name}
                      </Link>
                    </h2>
                    <span className="shrink-0 font-serif text-[22px] leading-none text-gold tabular-nums">
                      US${room.samplePriceUsd2Nights}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px] text-muted">
                    <p className="tabular-nums">
                      {room.bedConfig} · Max {room.maxGuests}
                    </p>
                    <p className="tabular-nums">
                      ~US${room.samplePricePerNightUsd}/night
                    </p>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[13px]">
                    <p className="tabular-nums text-muted">
                      {room.sizeSqm ? `${room.sizeSqm} m²` : 'Not specified'} ·{' '}
                      <span className={room.hasAC === true ? 'text-ink' : ''}>
                        {room.hasAC === true ? 'A/C included' : 'Check A/C'}
                      </span>
                      {room.hasBalcony ? ' · Balcony' : ''}
                    </p>

                    <Link
                      to={`/rooms/${room.slug}`}
                      className="inline-flex items-center gap-1 font-medium text-ink transition-colors group-hover:text-gold"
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

      {/* Hairline Comparison Table */}
      <section className="theme-surface border-t border-hairline bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-[60ch]">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              Side by Side
            </p>
            <h2 className="mt-3 font-serif text-[32px] font-normal leading-tight text-ink sm:text-[38px]">
              Room comparison
            </h2>
            <p className="mt-2.5 text-[14px] text-muted">
              Scroll horizontally on smaller screens to compare all six room categories.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto border-y border-hairline">
            <table className="w-full min-w-[920px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-hairline text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                  <th scope="col" className="sticky left-0 z-10 bg-surface py-4 pr-6">
                    Room Type
                  </th>
                  <th scope="col" className="px-4 py-4">Guests</th>
                  <th scope="col" className="px-4 py-4">Beds</th>
                  <th scope="col" className="px-4 py-4">Size</th>
                  <th scope="col" className="px-4 py-4">A/C</th>
                  <th scope="col" className="px-4 py-4">Balcony</th>
                  <th scope="col" className="px-4 py-4">Private Kitchen</th>
                  <th scope="col" className="px-4 py-4 text-right">2-night US$</th>
                  <th scope="col" className="py-4 pl-6 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {ROOMS.map((room) => (
                  <tr
                    key={room.slug}
                    className="transition-colors hover:bg-elevated/50"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-surface py-5 pr-6 font-serif text-[17px] font-normal text-ink"
                    >
                      <Link
                        to={`/rooms/${room.slug}`}
                        className="transition-colors hover:text-gold"
                      >
                        {room.name}
                      </Link>
                    </th>
                    <td className="px-4 py-5 tabular-nums text-ink">{room.maxGuests}</td>
                    <td className="px-4 py-5 text-muted">{room.bedConfig}</td>
                    <td className="px-4 py-5 tabular-nums text-ink">
                      {room.sizeSqm ? `${room.sizeSqm} m²` : 'Not specified'}
                    </td>
                    <td className="px-4 py-5">
                      {room.hasAC === true ? (
                        <span className="inline-flex items-center gap-1 font-medium text-gold">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Included
                        </span>
                      ) : (
                        <span className="text-muted">Confirm A/C</span>
                      )}
                    </td>
                    <td className="px-4 py-5 text-ink">{room.hasBalcony ? 'Yes' : '—'}</td>
                    <td className="px-4 py-5 text-ink">Yes</td>
                    <td className="px-4 py-5 text-right font-serif text-[18px] tabular-nums text-gold">
                      US${room.samplePriceUsd2Nights}
                    </td>
                    <td className="py-5 pl-6 text-right">
                      <Link
                        to={`/rooms/${room.slug}`}
                        className="whitespace-nowrap font-medium text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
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
            <div>
              <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.1em] text-ink">
                Cash only
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                Pay directly at the property on arrival. No prepayment or credit card is
                required on listed Booking.com sample rates.
              </p>
            </div>
            <div>
              <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.1em] text-ink">
                No cots / extra beds
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                Children of any age are welcome, though cots and extra beds are not available in
                any room category.
              </p>
            </div>
            <div>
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
