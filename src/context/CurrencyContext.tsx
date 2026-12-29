import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type CurrencyCode = 'USD' | 'LKR';

/**
 * Editable reference conversion rate (LKR per 1 USD).
 * Sourced from hotel-data.md / SAMPLE_RATE_WINDOW.approxFxNote:
 * "Approx. ~LKR 333/USD (late Dec 2026)" (e.g. ~LKR 4,999/night ≈ US$15/night).
 * Update this single constant whenever you want to adjust the LKR display estimate.
 */
export const APPROX_LKR_PER_USD = 333;

const STORAGE_KEY = 'mvi-currency';

interface FormatPriceOptions {
  /** Round LKR to nearest step (default 10) */
  roundTo?: number;
}

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  toggleCurrency: () => void;
  formatPrice: (usdAmount: number, opts?: FormatPriceOptions) => string;
  formatRateNote: () => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

function getInitialCurrency(): CurrencyCode {
  if (typeof window === 'undefined') return 'USD';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'LKR' ? 'LKR' : 'USD';
  } catch {
    return 'USD';
  }
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(getInitialCurrency);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, currency);
    } catch {
      // ignore storage errors in restricted browsing modes
    }
  }, [currency]);

  const setCurrency = useCallback((code: CurrencyCode) => {
    setCurrencyState(code);
  }, []);

  const toggleCurrency = useCallback(() => {
    setCurrencyState((prev) => (prev === 'USD' ? 'LKR' : 'USD'));
  }, []);

  const formatPrice = useCallback(
    (usdAmount: number, opts?: FormatPriceOptions) => {
      if (currency === 'LKR') {
        const step = opts?.roundTo ?? 10;
        const rounded = Math.round((usdAmount * APPROX_LKR_PER_USD) / step) * step;
        return `~LKR ${rounded.toLocaleString('en-LK')}`;
      }
      return `US$${usdAmount}`;
    },
    [currency]
  );

  const formatRateNote = useCallback(() => {
    if (currency === 'LKR') {
      return `Approx. LKR conversion (~LKR ${APPROX_LKR_PER_USD}/USD) — final rate confirmed on Booking.com.`;
    }
    return '';
  }, [currency]);

  const value = useMemo(
    () => ({ currency, setCurrency, toggleCurrency, formatPrice, formatRateNote }),
    [currency, setCurrency, toggleCurrency, formatPrice, formatRateNote]
  );

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used inside CurrencyProvider');
  }
  return ctx;
}
