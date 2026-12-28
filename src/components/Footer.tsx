import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { EXTERNAL_LINKS, PROPERTY } from '../data/hotel';
import { useBookingDrawer } from '../context/BookingDrawerContext';

const FOOTER_LINKS = [
  { label: 'Rooms & Rates', to: '/rooms' },
  { label: 'Facilities & Gallery', to: '/facilities' },
  { label: 'Location & Distances', to: '/location' },
  { label: 'Guest Reviews', to: '/reviews' },
  { label: 'Contact & Policies', to: '/contact' },
] as const;

export function Footer() {
  const { openDrawer } = useBookingDrawer();

  return (
    <footer className="theme-surface border-t border-hairline bg-page text-ink">
      {/* Quiet Invitation Band */}
      <div className="mx-auto max-w-[1360px] px-6 pt-20 pb-16 sm:px-10 lg:px-14 lg:pt-28 lg:pb-20">
        <div className="flex flex-col justify-between gap-10 border-b border-hairline pb-16 lg:flex-row lg:items-end lg:pb-20">
          <div className="max-w-[560px]">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              Mount View Inn · Kandy
            </p>
            <h2 className="mt-4 font-serif text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-[54px]">
              Plan your Kandy stay.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={openDrawer}
              className="btn-shimmer inline-flex h-12 cursor-pointer items-center rounded-[2px] bg-cta px-7 text-[13px] font-semibold tracking-[0.04em] text-cta-fg transition-colors hover:bg-cta-hover"
            >
              Check dates & reserve
            </button>
            <a
              href={PROPERTY.phoneHref}
              className="tabular-nums text-[15px] font-medium text-ink underline decoration-hairline underline-offset-8 transition-colors hover:text-gold hover:decoration-gold"
            >
              {PROPERTY.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Clean 3-Column Info Grid */}
        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              Address
            </p>
            <p className="mt-4 max-w-[34ch] text-[14px] leading-relaxed text-ink/90">
              {PROPERTY.address}
            </p>
            <p className="mt-2 text-[12px] text-muted">Plus Code: {PROPERTY.plusCode}</p>
            <p className="mt-4 text-[13px] leading-relaxed text-muted">
              Cash only on arrival. Check-in from 11:30 AM and check-out until 10:30 AM on
              Booking.com (Google Maps lists 3:00 PM / 11:00 AM).
            </p>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-ink/85 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              Verified Listings
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <a
                  href={EXTERNAL_LINKS.bookingCom}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink/85 transition-colors hover:text-gold"
                >
                  Booking.com
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold/80" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.agoda}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink/85 transition-colors hover:text-gold"
                >
                  Agoda
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold/80" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink/85 transition-colors hover:text-gold"
                >
                  Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold/80" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-hairline pt-6 pb-16 text-[12px] leading-relaxed text-muted md:pb-0">
          <p>
            Concept website preview built with publicly listed property details — rates,
            availability, policies and media subject to confirmation by Mount View Inn.
          </p>
        </div>
      </div>
    </footer>
  );
}
