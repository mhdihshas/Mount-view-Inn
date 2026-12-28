import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

interface BookingDrawerContextValue {
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const BookingDrawerContext = createContext<BookingDrawerContextValue | null>(null);

export function BookingDrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openDrawer = useCallback(() => setIsOpen(true), []);
  const closeDrawer = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, openDrawer, closeDrawer }),
    [isOpen, openDrawer, closeDrawer]
  );

  return (
    <BookingDrawerContext.Provider value={value}>
      {children}
    </BookingDrawerContext.Provider>
  );
}

export function useBookingDrawer(): BookingDrawerContextValue {
  const ctx = useContext(BookingDrawerContext);
  if (!ctx) {
    throw new Error('useBookingDrawer must be used inside BookingDrawerProvider');
  }
  return ctx;
}
