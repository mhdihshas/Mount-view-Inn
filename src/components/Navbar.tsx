import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { PROPERTY } from '../data/hotel';
import { useBookingDrawer } from '../context/BookingDrawerContext';
import { ThemeToggle } from './ThemeToggle';
import { CurrencyToggle } from './CurrencyToggle';
import { LUXURY_EASE } from './MotionPrimitives';
import { MagneticControl } from './SpatialPrimitives';

const NAV_ITEMS = [
  { label: 'Rooms', to: '/rooms' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Location', to: '/location' },
  { label: 'Contact', to: '/contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { openDrawer } = useBookingDrawer();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed top-3 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2 md:top-4">
      <div className="theme-surface flex h-14 items-center justify-between rounded-full border border-[#133A2B]/12 bg-[#FBF8F3]/90 px-5 shadow-[0_12px_36px_-18px_rgba(11,18,15,0.28)] backdrop-blur-xl md:h-16 md:px-6 dark:border-[#F5F1E8]/12 dark:bg-[#0E1814]/88 dark:shadow-[0_14px_40px_-18px_rgba(0,0,0,0.65)]">
        <Link
          to="/"
          className="group flex items-baseline gap-2.5 whitespace-nowrap leading-none focus-visible:rounded-full"
          aria-label="Mount View Inn Home"
        >
          <span className="font-serif text-[18px] font-medium tracking-[-0.015em] text-ink transition-colors group-hover:text-terracotta sm:text-[20px]">
            {PROPERTY.name}
          </span>
          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.22em] text-terracotta sm:inline">
            Kandy
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.to ||
              (item.to === '/rooms' && pathname.startsWith('/rooms/'));

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`relative whitespace-nowrap py-1.5 text-[13px] font-medium tracking-[0.015em] transition-colors ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-terracotta dark:bg-gold"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <CurrencyToggle layoutId="currency-pill-nav" />
          <ThemeToggle />
          <MagneticControl strength={3.5}>
            <button
              type="button"
              onClick={openDrawer}
              className="btn-shimmer inline-flex h-9 cursor-pointer items-center whitespace-nowrap rounded-full bg-cta px-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-cta-fg transition-colors hover:bg-cta-hover"
            >
              Book Stay
            </button>
          </MagneticControl>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:text-terracotta"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.26, ease: LUXURY_EASE }}
            className="mt-2.5 max-h-[calc(100svh-5.25rem)] overflow-y-auto overscroll-contain rounded-2xl border border-[#133A2B]/12 bg-[#FBF8F3]/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden dark:border-[#F5F1E8]/12 dark:bg-[#0E1814]/95"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.to ||
                  (item.to === '/rooms' && pathname.startsWith('/rooms/'));
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={`flex items-center justify-between border-b border-hairline py-3.5 font-serif text-[21px] font-normal transition-colors ${
                      isActive ? 'text-terracotta dark:text-gold' : 'text-ink hover:text-terracotta'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-terracotta dark:bg-gold"
                      />
                    )}
                  </NavLink>
                );
              })}

              <div className="mt-5 flex items-center justify-between border-b border-hairline pb-4">
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Display Currency
                </span>
                <CurrencyToggle layoutId="currency-pill-mobile" />
              </div>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openDrawer();
                  }}
                  className="btn-shimmer inline-flex h-11 flex-1 cursor-pointer items-center justify-center rounded-full bg-cta px-5 text-[13px] font-semibold tracking-[0.04em] text-cta-fg transition-colors hover:bg-cta-hover"
                >
                  Book Stay
                </button>
                <a
                  href={PROPERTY.phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-hairline px-5 text-[14px] font-medium text-ink transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  <Phone className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  <span className="tabular-nums">{PROPERTY.phoneDisplay}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
