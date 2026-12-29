import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useIsFinePointer } from './SpatialPrimitives';

export function CustomCursor() {
  const isFine = useIsFinePointer();
  const prefersReduced = useReducedMotion();
  const enabled = isFine && !prefersReduced;

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 360, damping: 32, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 360, damping: 32, mass: 0.45 });

  const [label, setLabel] = useState<string | null>(null);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: MouseEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);

      const target = event.target as HTMLElement | null;
      if (!target) {
        setHidden(true);
        return;
      }

      const tag = target.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'SELECT' ||
        tag === 'TEXTAREA' ||
        tag === 'IFRAME'
      ) {
        setHidden(true);
        setLabel(null);
        return;
      }

      setHidden(false);
      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      setLabel(cursorEl ? cursorEl.getAttribute('data-cursor') : null);
    };

    const handleLeave = () => {
      setHidden(true);
      setLabel(null);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      animate={{
        opacity: hidden ? 0 : 1,
        scale: label ? 1 : 0.72,
      }}
      transition={{ duration: 0.2 }}
      className="pointer-events-none fixed top-0 left-0 z-[90] flex items-center justify-center will-change-transform"
    >
      {label ? (
        <span className="rounded-full bg-[#133A2B] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F5F1E8] shadow-lg ring-1 ring-[#D6B265]/50 dark:bg-[#D6B265] dark:text-[#0B120F]">
          {label}
        </span>
      ) : (
        <span className="block h-5 w-5 rounded-full border border-terracotta/70 bg-transparent" />
      )}
    </motion.div>
  );
}
