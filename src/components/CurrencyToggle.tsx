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
      ? 'border-[#C7B49E] bg-[#F7EFE4]/90'
      : 'border-hairline bg-surface/70';

  const activePillClass =
    variant === 'sage'
      ? 'bg-[#162636]'
      : 'bg-[#162636] dark:bg-[#E0AD5B]';

  const activeTextClass =
    variant === 'sage'
      ? 'text-[#FAF6F0]'
      : 'text-[#FAF6F0] dark:text-[#0D151E]';

  const inactiveTextClass =
    variant === 'sage'
      ? 'text-[#4A3C30] hover:text-[#1A242E]'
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
