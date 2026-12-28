import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { PROPERTY } from '../data/hotel';
import { useBookingDrawer } from '../context/BookingDrawerContext';
import { ThemeToggle } from './ThemeToggle';
import { LUXURY_EASE } from './MotionPrimitives';

const NAV_ITEMS = [
  { label: 'Rooms', to: '/rooms' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Location', to: '/location' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { openDrawer } = useBookingDrawer();

  const isHome = pathname === '/';

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ease-out ${
        scrolled || mobileOpen || !isHome
          ? 'border-b border-hairline bg-[var(--nav-scrolled-bg)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[78px] max-w-[1360px] items-center justify-between px-6 sm:px-10 lg:px-14">
        <Link
          to="/"
          className="group flex flex-col leading-none focus-visible:rounded-[2px]"
          aria-label="Mount View Inn Home"
        >
          <span className="font-serif text-[21px] font-medium tracking-[-0.015em] text-ink transition-colors group-hover:text-gold sm:text-[23px]">
            {PROPERTY.name}
          </span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.26em] text-muted">
            Kandy
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.to ||
              (item.to === '/rooms' && pathname.startsWith('/rooms/'));

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`relative whitespace-nowrap py-2 text-[13px] font-medium tracking-[0.02em] transition-colors ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-px bg-gold"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <ThemeToggle />
          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex h-9 cursor-pointer items-center rounded-[2px] border border-strong px-5 text-[12px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-gold hover:text-gold"
          >
            Book Stay
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:text-gold"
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
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="overflow-hidden border-t border-hairline bg-surface lg:hidden"
          >
            <nav
              className="mx-auto flex max-w-[1360px] flex-col px-6 py-6 sm:px-10"
              aria-label="Mobile"
            >
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.to ||
                  (item.to === '/rooms' && pathname.startsWith('/rooms/'));
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={`flex items-center justify-between border-b border-hairline py-4 font-serif text-[22px] font-normal transition-colors ${
                      isActive ? 'text-gold' : 'text-ink hover:text-gold'
                    }`}
                  >
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openDrawer();
                  }}
                  className="btn-shimmer inline-flex h-11 flex-1 cursor-pointer items-center justify-center rounded-[2px] bg-cta px-5 text-[13px] font-semibold tracking-[0.04em] text-cta-fg transition-colors hover:bg-cta-hover"
                >
                  Book Stay
                </button>
                <a
                  href={PROPERTY.phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[2px] border border-hairline px-5 text-[14px] font-medium text-ink transition-colors hover:border-gold hover:text-gold"
                >
                  <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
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
