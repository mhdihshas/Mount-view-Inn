import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface DrawerPrefill {
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  roomSlug?: string;
}

interface BookingDrawerContextValue {
  isOpen: boolean;
  prefill: DrawerPrefill | null;
  openDrawer: (initial?: DrawerPrefill | unknown) => void;
  closeDrawer: () => void;
  clearPrefill: () => void;
}

const BookingDrawerContext = createContext<BookingDrawerContextValue | null>(null);

export function BookingDrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<DrawerPrefill | null>(null);

  const openDrawer = useCallback((initial?: DrawerPrefill | unknown) => {
    if (
      initial &&
      typeof initial === 'object' &&
      !('nativeEvent' in initial) &&
      ('checkIn' in initial || 'checkOut' in initial || 'adults' in initial || 'roomSlug' in initial)
    ) {
      setPrefill(initial as DrawerPrefill);
    } else {
      setPrefill(null);
    }
    setIsOpen(true);
  }, []);

  const closeDrawer = useCallback(() => setIsOpen(false), []);
  const clearPrefill = useCallback(() => setPrefill(null), []);

  const value = useMemo(
    () => ({ isOpen, prefill, openDrawer, closeDrawer, clearPrefill }),
    [isOpen, prefill, openDrawer, closeDrawer, clearPrefill]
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
