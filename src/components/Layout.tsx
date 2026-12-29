import type { ReactNode } from 'react';
import { Phone } from 'lucide-react';
import { PROPERTY } from '../data/hotel';
import { useBookingDrawer } from '../context/BookingDrawerContext';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgress } from './ScrollProgress';
import { BookingDrawer } from './BookingDrawer';
import { IntroCurtain } from './IntroCurtain';
import { CustomCursor } from './CustomCursor';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { openDrawer } = useBookingDrawer();

  return (
    <div className="theme-surface flex min-h-screen flex-col overflow-x-clip bg-page text-ink">
      <IntroCurtain />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <BookingDrawer />

      {/* Mobile Sticky Quick Action Bar */}
      <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-hairline bg-[#FAF6F0]/92 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden dark:bg-[#0D151E]/92">
        <div className="mx-auto flex max-w-[480px] items-center gap-2.5">
          <a
            href={PROPERTY.phoneHref}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-hairline text-[13px] font-medium text-ink transition-colors hover:border-terracotta hover:text-terracotta"
          >
            <Phone className="h-4 w-4 text-terracotta" aria-hidden="true" />
            Call Inn
          </a>
          <button
            type="button"
            onClick={openDrawer}
            className="btn-shimmer inline-flex h-11 flex-1 cursor-pointer items-center justify-center rounded-full bg-cta text-[13px] font-semibold text-cta-fg transition-colors hover:bg-cta-hover"
          >
            Check Dates
          </button>
        </div>
      </div>
    </div>
  );
}
