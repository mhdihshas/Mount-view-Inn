import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CalendarDays, Users } from 'lucide-react';
import { buildBookingUrl, SAMPLE_RATE_WINDOW } from '../data/hotel';

function addDaysIso(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return SAMPLE_RATE_WINDOW.checkOutIso;
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

interface QuickCheckBarProps {
  className?: string;
}

export function QuickCheckBar({ className = '' }: QuickCheckBarProps) {
  const [checkIn, setCheckIn] = useState<string>(SAMPLE_RATE_WINDOW.checkInIso);
  const [checkOut, setCheckOut] = useState<string>(SAMPLE_RATE_WINDOW.checkOutIso);
  const [adults, setAdults] = useState<number>(2);

  function handleCheckInChange(nextCheckIn: string) {
    setCheckIn(nextCheckIn);
    if (nextCheckIn && checkOut <= nextCheckIn) {
      setCheckOut(addDaysIso(nextCheckIn, 2));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const safeCheckOut = checkOut > checkIn ? checkOut : addDaysIso(checkIn, 2);
    const url = buildBookingUrl({
      checkIn,
      checkOut: safeCheckOut,
      adults,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`theme-surface rounded-[2px] border border-hairline bg-elevated/95 shadow-[0_20px_48px_-26px_rgba(0,0,0,0.55)] backdrop-blur-md ${className}`}
      aria-label="Check availability on Booking.com"
    >
      <div className="grid grid-cols-1 divide-y divide-hairline sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-[1fr_1fr_170px_220px]">
        <label className="flex flex-col px-5 py-4 sm:border-r sm:border-b sm:border-hairline lg:border-b-0">
          <span className="flex items-center gap-1.5 text-[12px] font-medium text-muted">
            <CalendarDays className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            Check-in
          </span>
          <input
            type="date"
            name="checkin"
            value={checkIn}
            onChange={(e) => handleCheckInChange(e.target.value)}
            required
            className="mt-1.5 w-full cursor-pointer bg-transparent text-[14px] font-semibold text-ink focus:outline-none"
          />
        </label>

        <label className="flex flex-col px-5 py-4 sm:border-b sm:border-hairline lg:border-r lg:border-b-0">
          <span className="flex items-center gap-1.5 text-[12px] font-medium text-muted">
            <CalendarDays className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            Check-out
          </span>
          <input
            type="date"
            name="checkout"
            value={checkOut}
            min={addDaysIso(checkIn, 1)}
            onChange={(e) => setCheckOut(e.target.value)}
            required
            className="mt-1.5 w-full cursor-pointer bg-transparent text-[14px] font-semibold text-ink focus:outline-none"
          />
        </label>

        <label className="flex flex-col px-5 py-4 sm:border-r sm:border-hairline">
          <span className="flex items-center gap-1.5 text-[12px] font-medium text-muted">
            <Users className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            Adults
          </span>
          <select
            name="adults"
            value={adults}
            onChange={(e) => setAdults(Number(e.target.value))}
            className="mt-1.5 w-full cursor-pointer bg-transparent text-[14px] font-semibold text-ink focus:outline-none"
          >
            <option value={1} className="bg-surface text-ink">1 adult</option>
            <option value={2} className="bg-surface text-ink">2 adults</option>
            <option value={3} className="bg-surface text-ink">3 adults</option>
            <option value={4} className="bg-surface text-ink">4 adults</option>
          </select>
        </label>

        <div className="flex items-stretch p-2.5">
          <button
            type="submit"
            className="btn-shimmer inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-[2px] bg-cta px-6 text-[13px] font-semibold tracking-[0.01em] text-cta-fg transition-colors hover:bg-cta-hover lg:whitespace-nowrap"
          >
            Check Availability
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="border-t border-hairline bg-surface/70 px-5 py-2 text-[12px] text-muted">
        Opens Booking.com with your selected dates · Pre-filled with sample window ({SAMPLE_RATE_WINDOW.shortRangeLabel})
      </div>
    </form>
  );
}
