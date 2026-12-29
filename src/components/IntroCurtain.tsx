import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE } from './MotionPrimitives';

const STORAGE_KEY = 'mvi-intro-seen';

export function IntroCurtain() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) !== '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible || prefersReduced) {
      if (prefersReduced && visible) setVisible(false);
      return;
    }

    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // ignore storage restrictions
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 680);

    return () => window.clearTimeout(timer);
  }, [visible, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D261C] text-[#F5F1E8]"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.42, ease: LUXURY_EASE }}
            className="flex flex-col items-center"
          >
            <svg
              width="44"
              height="24"
              viewBox="0 0 44 24"
              fill="none"
              className="mb-4 text-[#D6B265]"
            >
              <path
                d="M2 21L14.5 8.5L22 15.5L29.5 3.5L42 21"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line
                x1="2"
                y1="21"
                x2="42"
                y2="21"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.45"
              />
            </svg>
            <p className="font-serif text-[28px] font-medium tracking-[-0.015em] text-[#F5F1E8] sm:text-[34px]">
              Mount View Inn
            </p>
            <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D6B265]">
              Kandy · Sri Lanka
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
