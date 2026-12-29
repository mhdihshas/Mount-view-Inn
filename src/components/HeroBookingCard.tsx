import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import {
  EXTERNAL_LINKS,
  PROPERTY,
  ROOMS,
  SAMPLE_RATE_WINDOW,
} from '../data/hotel';
import { addDaysIso, getDefaultStayDates } from '../lib/dates';
import { LUXURY_EASE } from './MotionPrimitives';
import { MagneticControl } from './SpatialPrimitives';
import { useCurrency } from '../context/CurrencyContext';
import { useBookingDrawer } from '../context/BookingDrawerContext';

type HeroTab = 'book' | 'info';

const SHORT_ROOM_LABELS: Record<string, string> = {
  'budget-single-room': 'Budget Single',
  'double-room-mountain-view': 'Double Mtn View',
  'double-room-balcony': 'Double Balcony',
  'triple-room-mountain-view': 'Triple Mtn View',
  'double-room-air-conditioned': 'Double (A/C)',
  'family-room': 'Family Room',
};

export function HeroBookingCard() {
  const { formatPrice, formatRateNote } = useCurrency();
  const { openDrawer } = useBookingDrawer();
  const [defaults] = useState(() => getDefaultStayDates());
  const [activeTab, setActiveTab] = useState<HeroTab>('book');
  const [checkIn, setCheckIn] = useState<string>(defaults.checkIn);
  const [checkOut, setCheckOut] = useState<string>(defaults.checkOut);
  const [adults, setAdults] = useState<number>(2);
  const [selectedSlug, setSelectedSlug] = useState<string>('any');
  const [dateHint, setDateHint] = useState<string>('');

  const selectedRoom = ROOMS.find((room) => room.slug === selectedSlug) ?? null;
  const minSamplePrice = Math.min(...ROOMS.map((r) => r.samplePriceUsd2Nights));
  const rateNote = formatRateNote();

  function handleCheckInChange(nextCheckIn: string) {
    setCheckIn(nextCheckIn);
    if (nextCheckIn && checkOut <= nextCheckIn) {
      setCheckOut(addDaysIso(nextCheckIn, 1));
      setDateHint('Check-out adjusted to at least 1 night after check-in.');
    } else {
      setDateHint('');
    }
  }

  function handleCheckOutChange(nextCheckOut: string) {
    if (nextCheckOut && nextCheckOut <= checkIn) {
      setCheckOut(addDaysIso(checkIn, 1));
      setDateHint('Check-out must be after check-in.');
    } else {
      setCheckOut(nextCheckOut);
      setDateHint('');
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const safeCheckIn = checkIn < defaults.todayStr ? defaults.todayStr : checkIn;
    const safeCheckOut = checkOut > safeCheckIn ? checkOut : addDaysIso(safeCheckIn, 1);
    openDrawer({
      checkIn: safeCheckIn,
      checkOut: safeCheckOut,
      adults,
      roomSlug: selectedSlug !== 'any' ? selectedSlug : undefined,
    });
  }

  return (
    <div className="w-full max-w-[460px] lg:ml-auto">
      {/* Floating Compact Tab Pills above the Card */}
      <div
        role="tablist"
        aria-label="Hero booking options"
        className="mb-3 flex items-center gap-2"
      >
        {(
          [
            { id: 'book', label: 'Book Stay' },
            { id: 'info', label: 'Direct Info' },
          ] as const
        ).map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`relative inline-flex cursor-pointer items-center rounded-full px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                isActive
                  ? 'text-[#FBF8F3]'
                  : 'border border-white/15 bg-[#0F1B26]/70 text-[#E6E2D8] backdrop-blur-md hover:border-white/30 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="hero-card-tab"
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[#A64329] shadow-md"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Warm Sandstone Linen Card Body (forced light color-scheme for crisp dark date icons) */}
      <div className="rounded-[16px] border border-[#FAF6F0]/40 bg-[#EFE3D3]/94 p-5 text-[#1A242E] shadow-[0_28px_70px_rgba(11,18,25,0.38)] backdrop-blur-xl [color-scheme:light] sm:p-6 md:p-7">
        <AnimatePresence mode="wait">
          {activeTab === 'book' ? (
            <motion.form
              key="book-tab"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: LUXURY_EASE }}
              className="space-y-4"
            >
              {/* Clean single-source header (currency toggle lives in Navbar) */}
              <div className="flex items-baseline justify-between gap-4 border-b border-[#CBB8A2] pb-3.5">
                <h2 className="font-serif text-[25px] font-medium leading-tight text-[#1A242E]">
                  Check Dates & Rates
                </h2>
                <span className="shrink-0 text-[13px] font-semibold text-[#A64329] tabular-nums">
                  From {formatPrice(minSamplePrice)}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4A3C30]">
                    Check-in
                  </span>
                  <input
                    type="date"
                    name="checkin"
                    value={checkIn}
                    min={defaults.todayStr}
                    onChange={(e) => handleCheckInChange(e.target.value)}
                    required
                    className="w-full rounded-[8px] border border-[#C7B49E] bg-[#F7EFE4]/96 px-3 py-2.5 text-base font-medium text-[#1A242E] placeholder:text-[#5B4C3E] transition-colors focus:border-[#A64329] focus:outline-none sm:text-sm"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4A3C30]">
                    Check-out
                  </span>
                  <input
                    type="date"
                    name="checkout"
                    value={checkOut}
                    min={addDaysIso(checkIn, 1)}
                    onChange={(e) => handleCheckOutChange(e.target.value)}
                    required
                    className="w-full rounded-[8px] border border-[#C7B49E] bg-[#F7EFE4]/96 px-3 py-2.5 text-base font-medium text-[#1A242E] placeholder:text-[#5B4C3E] transition-colors focus:border-[#A64329] focus:outline-none sm:text-sm"
                  />
                </label>
              </div>

              {dateHint && (
                <p className="text-[12px] font-medium text-[#85311B]" role="status">
                  {dateHint}
                </p>
              )}

              {/* Room Preference gets generous full width so USD & LKR labels never clip */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-[120px_1fr]">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4A3C30]">
                    Guests
                  </span>
                  <select
                    name="adults"
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full cursor-pointer rounded-[8px] border border-[#C7B49E] bg-[#F7EFE4]/96 py-2.5 pr-6 pl-3 text-base font-medium text-[#1A242E] transition-colors focus:border-[#A64329] focus:outline-none sm:text-sm"
                  >
                    <option value={1}>1 Adult</option>
                    <option value={2}>2 Adults</option>
                    <option value={3}>3 Adults</option>
                    <option value={4}>4 Adults</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4A3C30]">
                    Room Preference
                  </span>
                  <select
                    name="room"
                    value={selectedSlug}
                    onChange={(e) => setSelectedSlug(e.target.value)}
                    className="w-full cursor-pointer rounded-[8px] border border-[#C7B49E] bg-[#F7EFE4]/96 py-2.5 pr-8 pl-3 text-base font-medium text-[#1A242E] tabular-nums transition-colors focus:border-[#A64329] focus:outline-none sm:text-sm"
                  >
                    <option value="any">Any room · {formatPrice(minSamplePrice)}+</option>
                    {ROOMS.map((room) => (
                      <option key={room.slug} value={room.slug}>
                        {SHORT_ROOM_LABELS[room.slug] ?? room.name} · {formatPrice(room.samplePriceUsd2Nights)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {selectedRoom && (
                <div className="flex items-center justify-between gap-3 rounded-[6px] border border-[#CBB8A2] bg-[#F7EFE4]/85 px-3 py-2 text-[12px]">
                  <span className="inline-flex items-center gap-2 font-medium text-[#1A242E]">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${
                        selectedRoom.hasAC === true ? 'bg-[#224B68]' : 'bg-[#B7791F]'
                      }`}
                    />
                    {selectedRoom.hasAC === true
                      ? 'A/C included'
                      : 'Confirm A/C before booking'}
                  </span>
                  <Link
                    to={`/rooms/${selectedRoom.slug}`}
                    className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#162636] underline decoration-[#162636]/35 underline-offset-4 hover:text-[#A64329] hover:decoration-[#A64329]"
                  >
                    View room
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              )}

              <div className="pt-1">
                <MagneticControl strength={3.5} className="w-full">
                  <button
                    type="submit"
                    className="btn-shimmer inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#162636] py-3.5 text-[14px] font-medium text-[#FAF6F0] transition-colors hover:bg-[#223A52]"
                  >
                    <span>Prepare Reservation Inquiry</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </MagneticControl>
              </div>

              <div className="space-y-1 text-[12px] leading-relaxed text-[#4A3C30]">
                <p>
                  Cash only on arrival · Reference rates: {SAMPLE_RATE_WINDOW.shortRangeLabel} ·
                  Cancellation varies by room & dates.
                </p>
                {rateNote && <p className="font-semibold text-[#162636]">{rateNote}</p>}
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="info-tab"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: LUXURY_EASE }}
              className="space-y-4"
            >
              <div className="border-b border-[#CBB8A2] pb-3.5">
                <h2 className="font-serif text-[25px] font-medium leading-tight text-[#1A242E]">
                  Plan Your Arrival
                </h2>
              </div>

              <dl className="divide-y divide-[#CBB8A2] text-[13px]">
                <div className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="font-semibold text-[#4A3C30]">Phone</dt>
                  <dd>
                    <a
                      href={PROPERTY.phoneHref}
                      className="font-semibold text-[#162636] tabular-nums underline decoration-[#162636]/35 underline-offset-4 hover:text-[#A64329] hover:decoration-[#A64329]"
                    >
                      {PROPERTY.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="shrink-0 font-semibold text-[#4A3C30]">Address</dt>
                  <dd className="text-[#1A242E] sm:text-right">
                    No. 163/1, William Gopallawa Mawatha, Deiyannewela, Kandy
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="shrink-0 font-semibold text-[#4A3C30]">Check-in / Out</dt>
                  <dd className="text-[#1A242E] sm:text-right">
                    11:30 AM / 10:30 AM
                    <span className="mt-0.5 block text-[11px] text-[#4A3C30]">
                      Google Maps lists 3:00 PM / 11:00 AM
                    </span>
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="shrink-0 font-semibold text-[#4A3C30]">Parking & Payment</dt>
                  <dd className="text-[#1A242E] sm:text-right">
                    Free private parking (reservation needed) · Cash only
                  </dd>
                </div>
              </dl>

              <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
                <a
                  href={PROPERTY.phoneHref}
                  className="btn-shimmer inline-flex h-11 items-center justify-center gap-1.5 rounded-[10px] bg-[#162636] px-4 text-[13px] font-medium text-[#FAF6F0] transition-colors hover:bg-[#223A52]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="tabular-nums">Call {PROPERTY.phoneDisplay}</span>
                </a>
                <a
                  href={EXTERNAL_LINKS.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-[10px] border border-[#C7B49E] bg-[#F7EFE4]/96 px-4 text-[13px] font-medium text-[#1A242E] transition-colors hover:border-[#A64329] hover:text-[#A64329]"
                >
                  <span>Open Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
