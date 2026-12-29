import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Phone, X } from 'lucide-react';
import {
  buildBookingUrl,
  EXTERNAL_LINKS,
  PROPERTY,
  SAMPLE_RATE_WINDOW,
} from '../data/hotel';
import { useBookingDrawer } from '../context/BookingDrawerContext';
import { useCurrency } from '../context/CurrencyContext';
import { addDaysIso, getDefaultStayDates } from '../lib/dates';
import { LUXURY_EASE } from './MotionPrimitives';

export function BookingDrawer() {
  const { isOpen, closeDrawer } = useBookingDrawer();
  const { formatPrice, formatRateNote } = useCurrency();
  const rateNote = formatRateNote();

  const [defaults] = useState(() => getDefaultStayDates());
  const [checkIn, setCheckIn] = useState<string>(defaults.checkIn);
  const [checkOut, setCheckOut] = useState<string>(defaults.checkOut);
  const [adults, setAdults] = useState<number>(2);
  const [dateHint, setDateHint] = useState<string>('');

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeDrawer]);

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
    const url = buildBookingUrl({
      checkIn: safeCheckIn,
      checkOut: safeCheckOut,
      adults,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          style={{ perspective: '1400px' }}
          role="dialog"
          aria-modal="true"
          aria-label="Check availability and reserve"
        >
          {/* Scrim backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Slide-over panel */}
          <motion.div
            initial={{ x: '100%', rotateY: -4, opacity: 0.92 }}
            animate={{ x: 0, rotateY: 0, opacity: 1 }}
            exit={{ x: '100%', rotateY: -3, opacity: 0.92 }}
            transition={{ duration: 0.42, ease: LUXURY_EASE }}
            style={{ transformOrigin: 'right center' }}
            className="theme-surface relative flex h-full w-full max-w-[440px] flex-col justify-between overflow-y-auto border-l border-hairline bg-surface px-7 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))] will-change-transform sm:px-9"
          >
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Reservations
                  </p>
                  <h2 className="mt-2 font-serif text-[30px] font-medium leading-tight text-ink">
                    Plan your stay
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close booking drawer"
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline text-ink transition-colors hover:border-gold hover:text-gold"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <label className="block">
                  <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-muted">
                    Check-in date
                  </span>
                  <input
                    type="date"
                    name="checkin"
                    value={checkIn}
                    min={defaults.todayStr}
                    onChange={(e) => handleCheckInChange(e.target.value)}
                    required
                    className="mt-2 w-full border-b border-strong bg-transparent pb-2.5 text-base font-medium text-ink transition-colors focus:border-gold focus:outline-none sm:text-[15px]"
                  />
                </label>

                <label className="block">
                  <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-muted">
                    Check-out date
                  </span>
                  <input
                    type="date"
                    name="checkout"
                    value={checkOut}
                    min={addDaysIso(checkIn, 1)}
                    onChange={(e) => handleCheckOutChange(e.target.value)}
                    required
                    className="mt-2 w-full border-b border-strong bg-transparent pb-2.5 text-base font-medium text-ink transition-colors focus:border-gold focus:outline-none sm:text-[15px]"
                  />
                </label>

                {dateHint && (
                  <p className="text-[12px] text-terracotta dark:text-gold" role="status">
                    {dateHint}
                  </p>
                )}

                <label className="block">
                  <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-muted">
                    Guests
                  </span>
                  <select
                    name="adults"
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="mt-2 w-full cursor-pointer border-b border-strong bg-transparent pb-2.5 text-base font-medium text-ink transition-colors focus:border-gold focus:outline-none sm:text-[15px]"
                  >
                    <option value={1} className="bg-surface text-ink">1 adult</option>
                    <option value={2} className="bg-surface text-ink">2 adults</option>
                    <option value={3} className="bg-surface text-ink">3 adults</option>
                    <option value={4} className="bg-surface text-ink">4 adults</option>
                  </select>
                </label>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="btn-shimmer inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-cta px-6 text-[14px] font-semibold text-cta-fg transition-colors hover:bg-cta-hover"
                  >
                    Continue to Booking.com
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>

              <div className="mt-8 space-y-4 border-t border-hairline pt-6 text-[13px] leading-relaxed text-muted">
                <p>
                  <span className="font-medium text-ink">Sample rate window:</span>{' '}
                  <span className="tabular-nums">{SAMPLE_RATE_WINDOW.shortRangeLabel}</span> · 2
                  nights from{' '}
                  <span className="tabular-nums text-ink">{formatPrice(20)}</span> (taxes &
                  charges included; rates vary by dates).
                  {rateNote && (
                    <span className="mt-1 block text-[12px] text-gold">{rateNote}</span>
                  )}
                </p>
                <p>
                  <span className="font-medium text-ink">Payment:</span> Cash only at the
                  property. No prepayment or credit card required on listed Booking.com rates.
                </p>
                <p>
                  <span className="font-medium text-ink">Check-in / out:</span> From 11:30 AM and
                  until 10:30 AM (Booking.com). Google Maps lists 3:00 PM / 11:00 AM.
                </p>
                <p>
                  <span className="font-medium text-ink">A/C note:</span> Explicitly listed on
                  Double Room (Air-Conditioned) and Family Room only — confirm other categories
                  before booking.
                </p>
              </div>
            </div>

            <div className="mt-10 space-y-3 border-t border-hairline pt-6">
              <a
                href={PROPERTY.phoneHref}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-[2px] border border-hairline text-[14px] font-medium text-ink transition-colors hover:border-gold hover:text-gold"
              >
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                <span className="tabular-nums">Call {PROPERTY.phoneDisplay}</span>
              </a>
              <a
                href={EXTERNAL_LINKS.agoda}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 py-1 text-[13px] text-muted transition-colors hover:text-gold"
              >
                Also listed on Agoda
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
