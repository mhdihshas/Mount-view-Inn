import { motion } from 'framer-motion';
import { useCurrency, type CurrencyCode } from '../context/CurrencyContext';
import { LUXURY_EASE } from './MotionPrimitives';

interface CurrencyToggleProps {
  layoutId?: string;
  variant?: 'nav' | 'sage';
  className?: string;
}

const OPTIONS: CurrencyCode[] = ['USD', 'LKR'];

export function CurrencyToggle({
  layoutId = 'currency-pill',
  variant = 'nav',
  className = '',
}: CurrencyToggleProps) {
  const { currency, setCurrency } = useCurrency();

  const containerClass =
    variant === 'sage'
      ? 'border-[#AEC4B7] bg-[#EAF2EC]/90'
      : 'border-hairline bg-surface/70';

  const activePillClass =
    variant === 'sage'
      ? 'bg-[#133A2B]'
      : 'bg-[#133A2B] dark:bg-[#D6B265]';

  const activeTextClass =
    variant === 'sage'
      ? 'text-[#F5F1E8]'
      : 'text-[#F5F1E8] dark:text-[#0B120F]';

  const inactiveTextClass =
    variant === 'sage'
      ? 'text-[#3E5449] hover:text-[#11241C]'
      : 'text-muted hover:text-ink';

  return (
    <div
      role="group"
      aria-label="Select display currency"
      className={`inline-flex items-center rounded-full border p-0.5 ${containerClass} ${className}`}
    >
      {OPTIONS.map((code) => {
        const isActive = currency === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={isActive}
            aria-label={`Show prices in ${code}`}
            onClick={() => setCurrency(code)}
            className={`relative cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.06em] transition-colors ${
              isActive ? activeTextClass : inactiveTextClass
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ duration: 0.25, ease: LUXURY_EASE }}
                aria-hidden="true"
                className={`absolute inset-0 rounded-full ${activePillClass}`}
              />
            )}
            <span className="relative z-10">{code}</span>
          </button>
        );
      })}
    </div>
  );
}
