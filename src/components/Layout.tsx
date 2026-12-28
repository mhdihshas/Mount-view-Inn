import type { ReactNode } from 'react';
import { Phone } from 'lucide-react';
import { PROPERTY } from '../data/hotel';
import { useBookingDrawer } from '../context/BookingDrawerContext';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgress } from './ScrollProgress';
import { BookingDrawer } from './BookingDrawer';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { openDrawer } = useBookingDrawer();

  return (
    <div className="theme-surface flex min-h-screen flex-col overflow-x-clip bg-page text-ink">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <BookingDrawer />

      {/* Mobile Sticky Quick Action Bar */}
      <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-hairline bg-[var(--nav-scrolled-bg)] px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-[480px] items-center gap-2.5">
          <a
            href={PROPERTY.phoneHref}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-[2px] border border-hairline text-[13px] font-medium text-ink transition-colors hover:border-gold hover:text-gold"
          >
            <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
            Call Inn
          </a>
          <button
            type="button"
            onClick={openDrawer}
            className="btn-shimmer inline-flex h-11 flex-1 cursor-pointer items-center justify-center rounded-[2px] bg-cta text-[13px] font-semibold text-cta-fg transition-colors hover:bg-cta-hover"
          >
            Check Dates
          </button>
        </div>
      </div>
    </div>
  );
}
