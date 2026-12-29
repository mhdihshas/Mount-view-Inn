import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Phone, X } from 'lucide-react';
import {
  buildBookingUrl,
  EXTERNAL_LINKS,
  PROPERTY,
  ROOMS,
} from '../data/hotel';
import { useBookingDrawer } from '../context/BookingDrawerContext';
import { useCurrency } from '../context/CurrencyContext';
import { addDaysIso, getDefaultStayDates } from '../lib/dates';
import { LUXURY_EASE } from './MotionPrimitives';

type DrawerStep = 'form' | 'summary';

function generateInquiryRef(): string {
  const year = new Date().getFullYear();
  const buf = new Uint32Array(1);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(buf);
  } else {
    buf[0] = Math.floor(Math.random() * 9000) + 1000;
  }
  const code = String((buf[0] % 9000) + 1000);
  return `MVI-${year}-${code}`;
}

function getNightCount(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diffMs = end.getTime() - start.getTime();
  const nights = Math.round(diffMs / 86400000);
  return Number.isFinite(nights) && nights >= 1 ? nights : 1;
}

async function copyToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'absolute';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}

export function BookingDrawer() {
  const { isOpen, prefill, closeDrawer } = useBookingDrawer();
  const { formatPrice, formatRateNote } = useCurrency();
  const rateNote = formatRateNote();

  const [defaults] = useState(() => getDefaultStayDates());
  const [step, setStep] = useState<DrawerStep>('form');
  const [referenceId, setReferenceId] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const [checkIn, setCheckIn] = useState<string>(defaults.checkIn);
  const [checkOut, setCheckOut] = useState<string>(defaults.checkOut);
  const [adults, setAdults] = useState<number>(2);
  const [roomSlug, setRoomSlug] = useState<string>(ROOMS[0].slug);
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [requests, setRequests] = useState<string>('');
  const [dateHint, setDateHint] = useState<string>('');
  const [formError, setFormError] = useState<string>('');

  // Sync prefill values each time drawer opens
  useEffect(() => {
    if (!isOpen) return;
    setStep('form');
    setCopied(false);
    setFormError('');
    setDateHint('');

    if (prefill) {
      if (prefill.checkIn) {
        const safeIn =
          prefill.checkIn < defaults.todayStr ? defaults.todayStr : prefill.checkIn;
        setCheckIn(safeIn);
        if (prefill.checkOut && prefill.checkOut > safeIn) {
          setCheckOut(prefill.checkOut);
        } else {
          setCheckOut(addDaysIso(safeIn, 2));
        }
      }
      if (prefill.adults && prefill.adults >= 1 && prefill.adults <= 4) {
        setAdults(prefill.adults);
      }
      if (prefill.roomSlug && ROOMS.some((r) => r.slug === prefill.roomSlug)) {
        setRoomSlug(prefill.roomSlug);
      }
    }
  }, [isOpen, prefill, defaults.todayStr]);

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

  const selectedRoom = useMemo(
    () => ROOMS.find((r) => r.slug === roomSlug) ?? ROOMS[0],
    [roomSlug]
  );

  const nights = useMemo(() => getNightCount(checkIn, checkOut), [checkIn, checkOut]);
  const estimatedUsd = useMemo(
    () => Math.round((selectedRoom.samplePriceUsd2Nights / 2) * nights),
    [selectedRoom.samplePriceUsd2Nights, nights]
  );

  const liveBookingUrl = useMemo(
    () => buildBookingUrl({ checkIn, checkOut, adults }),
    [checkIn, checkOut, adults]
  );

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

  function handlePrepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    if (!trimmedName) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!trimmedPhone) {
      setFormError('Please enter a contact phone number.');
      return;
    }
    setFormError('');
    setReferenceId(generateInquiryRef());
    setCopied(false);
    setStep('summary');
  }

  async function handleCopySummary() {
    const acStatus =
      selectedRoom.hasAC === true
        ? 'A/C Included'
        : 'A/C Not Listed — confirm before booking';
    const lines = [
      `Reservation Inquiry — Mount View Inn, Kandy`,
      `Reference: ${referenceId}`,
      `Guest: ${fullName.trim()}`,
      `Phone: ${phone.trim()}`,
      ...(email.trim() ? [`Email: ${email.trim()}`] : []),
      `Room: ${selectedRoom.name} (${acStatus})`,
      `Dates: ${checkIn} to ${checkOut} (${nights} ${nights === 1 ? 'night' : 'nights'})`,
      `Guests: ${adults} ${adults === 1 ? 'adult' : 'adults'}`,
      `Est. Total: ${formatPrice(estimatedUsd)}`,
      `Payment: Cash only on arrival`,
      ...(requests.trim() ? [`Notes: ${requests.trim()}`] : []),
      ``,
      `Note: No booking has been submitted or confirmed online by this website. Call ${PROPERTY.phoneDisplay} or verify live availability on Booking.com.`,
    ];
    await copyToClipboard(lines.join('\n'));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          style={{ perspective: '1400px' }}
          role="dialog"
          aria-modal="true"
          aria-label="Prepare reservation inquiry"
        >
          {/* Scrim backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-[#0B1219]/65 backdrop-blur-sm"
          />

          {/* Slide-over panel */}
          <motion.div
            initial={{ x: '100%', rotateY: -4, opacity: 0.92 }}
            animate={{ x: 0, rotateY: 0, opacity: 1 }}
            exit={{ x: '100%', rotateY: -3, opacity: 0.92 }}
            transition={{ duration: 0.42, ease: LUXURY_EASE }}
            style={{ transformOrigin: 'right center' }}
            className="theme-surface relative flex h-full w-full max-w-[470px] flex-col overflow-y-auto border-l border-hairline bg-[#FAF6F0] px-6 pt-7 pb-[calc(2rem+env(safe-area-inset-bottom))] text-ink will-change-transform sm:px-8 dark:bg-[#14202C]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
              <div>
                <span className="inline-flex rounded-full border border-terracotta/30 bg-blush px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                  {step === 'form'
                    ? 'Reservation Inquiry · No Online Charge'
                    : 'Inquiry Prepared'}
                </span>
                <h2 className="mt-2.5 font-serif text-[28px] font-medium leading-tight text-ink sm:text-[30px]">
                  {step === 'form' ? 'Prepare Reservation Inquiry' : 'Your Inquiry Is Ready.'}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close inquiry drawer"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline text-ink transition-colors hover:border-terracotta hover:text-terracotta sm:h-10 sm:w-10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              {step === 'form' ? (
                <motion.form
                  key="inquiry-form"
                  onSubmit={handlePrepare}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: LUXURY_EASE }}
                  className="mt-6 flex flex-1 flex-col space-y-4"
                >
                  {/* Dates */}
                  <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                        Check-in
                      </span>
                      <input
                        type="date"
                        name="checkin"
                        value={checkIn}
                        min={defaults.todayStr}
                        onChange={(e) => handleCheckInChange(e.target.value)}
                        required
                        className="w-full rounded-[8px] border border-strong bg-white px-3 py-2.5 text-base font-medium text-ink transition-colors focus:border-terracotta focus:outline-none sm:text-sm dark:bg-[#182534]"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                        Check-out
                      </span>
                      <input
                        type="date"
                        name="checkout"
                        value={checkOut}
                        min={addDaysIso(checkIn, 1)}
                        onChange={(e) => handleCheckOutChange(e.target.value)}
                        required
                        className="w-full rounded-[8px] border border-strong bg-white px-3 py-2.5 text-base font-medium text-ink transition-colors focus:border-terracotta focus:outline-none sm:text-sm dark:bg-[#182534]"
                      />
                    </label>
                  </div>

                  {dateHint && (
                    <p className="text-[12px] font-medium text-terracotta" role="status">
                      {dateHint}
                    </p>
                  )}

                  {/* Guests & Room */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-[110px_1fr]">
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                        Guests
                      </span>
                      <select
                        name="adults"
                        value={adults}
                        onChange={(e) => setAdults(Number(e.target.value))}
                        className="w-full cursor-pointer rounded-[8px] border border-strong bg-white py-2.5 pr-6 pl-3 text-base font-medium text-ink transition-colors focus:border-terracotta focus:outline-none sm:text-sm dark:bg-[#182534]"
                      >
                        <option value={1}>1 adult</option>
                        <option value={2}>2 adults</option>
                        <option value={3}>3 adults</option>
                        <option value={4}>4 adults</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                        Room Category
                      </span>
                      <select
                        name="roomSlug"
                        value={roomSlug}
                        onChange={(e) => setRoomSlug(e.target.value)}
                        className="w-full cursor-pointer rounded-[8px] border border-strong bg-white py-2.5 pr-8 pl-3 text-base font-medium text-ink transition-colors focus:border-terracotta focus:outline-none sm:text-sm dark:bg-[#182534]"
                      >
                        {ROOMS.map((room) => (
                          <option key={room.slug} value={room.slug}>
                            {room.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  {/* A/C status hint for selected room */}
                  <p className="inline-flex items-center gap-2 text-[12px] text-muted">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${
                        selectedRoom.hasAC === true
                          ? 'bg-accent-emerald'
                          : 'bg-gold'
                      }`}
                    />
                    {selectedRoom.hasAC === true
                      ? 'A/C included in this room category'
                      : 'A/C not listed — confirm before booking'}
                  </p>

                  {/* Contact Inputs */}
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                      Full Name <span className="text-terracotta">*</span>
                    </span>
                    <input
                      type="text"
                      name="fullName"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      required
                      className="w-full rounded-[8px] border border-strong bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted/60 transition-colors focus:border-terracotta focus:outline-none sm:text-sm dark:bg-[#182534]"
                    />
                  </label>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                        Phone Number <span className="text-terracotta">*</span>
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+94 ..."
                        required
                        className="w-full rounded-[8px] border border-strong bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted/60 transition-colors focus:border-terracotta focus:outline-none sm:text-sm dark:bg-[#182534]"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                        Email (optional)
                      </span>
                      <input
                        type="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-[8px] border border-strong bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted/60 transition-colors focus:border-terracotta focus:outline-none sm:text-sm dark:bg-[#182534]"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                      Special Requests (optional)
                    </span>
                    <textarea
                      name="requests"
                      rows={2}
                      value={requests}
                      onChange={(e) => setRequests(e.target.value)}
                      placeholder="Estimated arrival time, parking note..."
                      className="w-full resize-none rounded-[8px] border border-strong bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted/60 transition-colors focus:border-terracotta focus:outline-none sm:text-sm dark:bg-[#182534]"
                    />
                  </label>

                  {formError && (
                    <p className="text-[12px] font-medium text-terracotta" role="alert">
                      {formError}
                    </p>
                  )}

                  {/* Live Estimated Rate Breakdown */}
                  <div className="rounded-[10px] border border-hairline bg-[#F2E7DA] p-4 dark:bg-[#182534]">
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-ink">
                          Est. Total
                        </p>
                        <p className="mt-0.5 text-[12px] tabular-nums text-muted">
                          {nights} {nights === 1 ? 'night' : 'nights'} · reference 2-night rate
                        </p>
                      </div>
                      <p className="font-serif text-[26px] font-medium leading-none tabular-nums text-accent-emerald dark:text-gold">
                        {formatPrice(estimatedUsd)}
                      </p>
                    </div>
                    <p className="mt-3 border-t border-hairline pt-2.5 text-[11.5px] leading-relaxed text-muted">
                      Estimated from reference 2-night rates — final rate confirmed by the
                      property. Cash only on arrival.
                      {rateNote ? ` ${rateNote}` : ''}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3 pt-1">
                    <button
                      type="submit"
                      className="btn-shimmer inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-[8px] bg-[#A64329] px-6 text-[14px] font-semibold text-[#FAF6F0] transition-colors hover:bg-[#8C3620] dark:bg-[#DC7254] dark:text-[#0D151E] dark:hover:bg-[#E88468]"
                    >
                      Prepare Reservation Inquiry
                    </button>

                    <a
                      href={liveBookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 py-1 text-[13px] font-medium text-accent-emerald underline decoration-accent-emerald/35 underline-offset-4 transition-colors hover:text-terracotta dark:text-gold dark:decoration-gold/35"
                    >
                      Skip & check live dates on Booking.com
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="inquiry-summary"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: LUXURY_EASE }}
                  className="mt-6 flex flex-1 flex-col justify-between space-y-6"
                >
                  <div className="space-y-5">
                    <p className="text-[14px] leading-relaxed text-muted">
                      Thank you,{' '}
                      <span className="font-semibold text-ink">{fullName.trim()}</span>. Your
                      inquiry summary is ready below.
                    </p>

                    <dl className="divide-y divide-hairline rounded-[12px] border border-hairline bg-[#F2E7DA] px-5 py-1 text-[13px] dark:bg-[#182534]">
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-muted">Reference ID</dt>
                        <dd className="font-semibold tracking-[0.06em] tabular-nums text-terracotta dark:text-gold">
                          {referenceId}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="shrink-0 text-muted">Room</dt>
                        <dd className="text-right font-medium text-ink">
                          {selectedRoom.name}
                          <span className="mt-0.5 block text-[11.5px] font-normal text-muted">
                            {selectedRoom.hasAC === true
                              ? 'A/C Included'
                              : 'Confirm A/C before booking'}
                          </span>
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="shrink-0 text-muted">Dates & Nights</dt>
                        <dd className="text-right font-medium tabular-nums text-ink">
                          {checkIn} → {checkOut}
                          <span className="mt-0.5 block text-[11.5px] font-normal text-muted">
                            {nights} {nights === 1 ? 'night' : 'nights'}
                          </span>
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-muted">Guests</dt>
                        <dd className="font-medium tabular-nums text-ink">
                          {adults} {adults === 1 ? 'adult' : 'adults'}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="shrink-0 text-muted">Contact</dt>
                        <dd className="text-right font-medium text-ink">
                          <span className="block tabular-nums">{phone.trim()}</span>
                          {email.trim() && (
                            <span className="mt-0.5 block break-all text-[12px] font-normal text-muted">
                              {email.trim()}
                            </span>
                          )}
                        </dd>
                      </div>
                      {requests.trim() && (
                        <div className="py-3">
                          <dt className="text-muted">Special Requests</dt>
                          <dd className="mt-1 text-ink">{requests.trim()}</dd>
                        </div>
                      )}
                      <div className="flex items-baseline justify-between gap-4 py-3.5">
                        <dt className="font-semibold text-ink">Est. Total</dt>
                        <dd className="font-serif text-[24px] font-medium tabular-nums text-accent-emerald dark:text-gold">
                          {formatPrice(estimatedUsd)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-muted">Payment</dt>
                        <dd className="font-medium text-ink">Cash only on arrival</dd>
                      </div>
                    </dl>

                    <p className="rounded-[8px] border-l-2 border-terracotta bg-blush px-4 py-3 text-[12.5px] leading-relaxed text-ink">
                      No booking has been submitted or confirmed online by this website. Save
                      this reference and call{' '}
                      <a
                        href={PROPERTY.phoneHref}
                        className="font-semibold tabular-nums underline decoration-terracotta/50 underline-offset-4"
                      >
                        {PROPERTY.phoneDisplay}
                      </a>{' '}
                      or verify live availability on Booking.com.
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="btn-shimmer inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#162636] px-5 text-[13px] font-semibold text-[#F4EFE8] transition-colors hover:bg-[#223A52] dark:bg-[#E0AD5B] dark:text-[#0D151E] dark:hover:bg-[#EBC075]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy Inquiry Details
                        </>
                      )}
                    </button>

                    <a
                      href={liveBookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-[8px] border border-strong bg-white px-5 text-[13px] font-semibold text-ink transition-colors hover:border-terracotta hover:text-terracotta dark:bg-[#182534]"
                    >
                      Check Live Dates on Booking.com
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href={PROPERTY.phoneHref}
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[8px] border border-hairline px-5 text-[13px] font-medium text-ink transition-colors hover:border-accent-emerald hover:text-accent-emerald dark:hover:border-gold dark:hover:text-gold"
                    >
                      <Phone className="h-4 w-4 text-terracotta" aria-hidden="true" />
                      <span className="tabular-nums">Call {PROPERTY.phoneDisplay}</span>
                    </a>

                    <div className="flex items-center justify-between pt-2 text-[13px]">
                      <button
                        type="button"
                        onClick={() => setStep('form')}
                        className="cursor-pointer font-medium text-muted underline decoration-hairline underline-offset-4 transition-colors hover:text-ink"
                      >
                        Edit Details
                      </button>
                      <button
                        type="button"
                        onClick={closeDrawer}
                        className="cursor-pointer font-semibold text-terracotta transition-colors hover:opacity-80"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer external link hint on form step */}
            {step === 'form' && (
              <div className="mt-5 border-t border-hairline pt-4 text-center text-[12px] text-muted">
                Also listed on{' '}
                <a
                  href={EXTERNAL_LINKS.agoda}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline decoration-hairline underline-offset-4 hover:text-terracotta"
                >
                  Agoda
                </a>
                . Direct phone:{' '}
                <a
                  href={PROPERTY.phoneHref}
                  className="font-medium tabular-nums text-ink hover:text-terracotta"
                >
                  {PROPERTY.phoneDisplay}
                </a>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
