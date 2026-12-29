import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { EXTERNAL_LINKS, PROPERTY } from '../data/hotel';
import { useBookingDrawer } from '../context/BookingDrawerContext';
import { MagneticControl } from './SpatialPrimitives';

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
    <footer className="theme-surface bg-emerald-anchor text-[#F4EFE8]">
      <div className="mx-auto max-w-[1360px] px-6 pt-20 pb-16 sm:px-10 lg:px-14 lg:pt-28 lg:pb-20">
        <div className="flex flex-col justify-between gap-10 border-b border-white/15 pb-16 lg:flex-row lg:items-end lg:pb-20">
          <div className="max-w-[560px]">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DC7254]">
              <span aria-hidden="true" className="h-px w-7 bg-[#DC7254]" />
              Mount View Inn · Kandy
            </p>
            <h2 className="mt-4 font-serif text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-[#F4EFE8] sm:text-[54px]">
              Plan your Kandy stay.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <MagneticControl strength={4}>
              <button
                type="button"
                onClick={openDrawer}
                className="btn-shimmer inline-flex h-12 cursor-pointer items-center rounded-full bg-[#DC7254] px-7 text-[13px] font-semibold tracking-[0.04em] text-[#0D151E] transition-colors hover:bg-[#E88468]"
              >
                Check dates & reserve
              </button>
            </MagneticControl>
            <a
              href={PROPERTY.phoneHref}
              className="tabular-nums text-[15px] font-medium text-[#F4EFE8] underline decoration-[#E0AD5B]/45 underline-offset-8 transition-colors hover:text-[#E0AD5B] hover:decoration-[#E0AD5B]"
            >
              {PROPERTY.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E0AD5B]">
              Address
            </p>
            <p className="mt-4 max-w-[34ch] text-[14px] leading-relaxed text-[#F4EFE8]/90">
              {PROPERTY.address}
            </p>
            <p className="mt-2 text-[12px] text-[#AEBCC9]">Plus Code: {PROPERTY.plusCode}</p>
            <p className="mt-4 text-[13px] leading-relaxed text-[#AEBCC9]">
              Cash only on arrival. Check-in from 11:30 AM and check-out until 10:30 AM on
              Booking.com (Google Maps lists 3:00 PM / 11:00 AM).
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E0AD5B]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#F4EFE8]/85 transition-colors hover:text-[#E0AD5B]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E0AD5B]">
              Verified Listings
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <a
                  href={EXTERNAL_LINKS.bookingCom}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-0 text-[#F4EFE8]/85 outline-none transition-colors hover:text-[#E0AD5B] focus-visible:underline"
                >
                  Booking.com
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#DC7254]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.agoda}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-0 text-[#F4EFE8]/85 outline-none transition-colors hover:text-[#E0AD5B] focus-visible:underline"
                >
                  Agoda
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#DC7254]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-0 text-[#F4EFE8]/85 outline-none transition-colors hover:text-[#E0AD5B] focus-visible:underline"
                >
                  Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#DC7254]" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/12 pt-6 pb-[calc(4.75rem+env(safe-area-inset-bottom))] text-[12px] leading-relaxed text-[#AEBCC9] md:pb-0">
          <p>
            Concept website preview built with publicly listed property details — rates,
            availability, policies and media subject to confirmation by Mount View Inn.
          </p>
        </div>
      </div>
    </footer>
  );
}
