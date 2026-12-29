import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { LUXURY_EASE } from './MotionPrimitives';

const SPATIAL_SPRING = { stiffness: 180, damping: 26, mass: 0.8 } as const;

export function useIsFinePointer(): boolean {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  return fine;
}

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  sheen?: boolean;
  edgeGlow?: boolean;
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 4,
  sheen = true,
  edgeGlow = false,
}: TiltCardProps) {
  const isFine = useIsFinePointer();
  const prefersReduced = useReducedMotion();
  const enable3D = isFine && !prefersReduced;

  const ref = useRef<HTMLDivElement | null>(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawPointerX = useMotionValue(50);
  const rawPointerY = useMotionValue(50);
  const rawOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, SPATIAL_SPRING);
  const rotateY = useSpring(rawRotateY, SPATIAL_SPRING);
  const sheenOpacity = useSpring(rawOpacity, { stiffness: 200, damping: 28 });

  const sheenBg = useMotionTemplate`radial-gradient(360px circle at ${rawPointerX}% ${rawPointerY}%, var(--specular-sheen), transparent 68%)`;
  const edgeBg = useMotionTemplate`radial-gradient(260px circle at ${rawPointerX}% ${rawPointerY}%, var(--specular-edge), transparent 70%)`;

  function handleMouseMove(event: ReactMouseEvent<HTMLDivElement>) {
    if (!enable3D || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 2 * maxTilt);
    rawRotateX.set((0.5 - py) * 2 * maxTilt);
    rawPointerX.set(px * 100);
    rawPointerY.set(py * 100);
    rawOpacity.set(1);
  }

  function handleMouseLeave() {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawOpacity.set(0);
  }

  if (!enable3D) {
    return <div className={`relative ${className}`}>{children}</div>;
  }

  return (
    <div style={{ perspective: '1100px' }} className={`relative ${className}`}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full w-full will-change-transform"
      >
        {children}

        {sheen && (
          <motion.div
            aria-hidden="true"
            style={{ background: sheenBg, opacity: sheenOpacity }}
            className="pointer-events-none absolute inset-0 z-20"
          />
        )}

        {edgeGlow && (
          <motion.div
            aria-hidden="true"
            style={{ background: edgeBg, opacity: sheenOpacity }}
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] p-px [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude]"
          />
        )}
      </motion.div>
    </div>
  );
}

interface MagneticControlProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticControl({
  children,
  className = '',
  strength = 4,
}: MagneticControlProps) {
  const isFine = useIsFinePointer();
  const prefersReduced = useReducedMotion();
  const enabled = isFine && !prefersReduced;

  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 22, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 220, damping: 22, mass: 0.6 });

  function handleMouseMove(event: ReactMouseEvent<HTMLDivElement>) {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const ny = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(Math.max(-1, Math.min(1, nx)) * strength);
    rawY.set(Math.max(-1, Math.min(1, ny)) * strength);
  }

  function handleMouseLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  if (!enabled) {
    return <div className={`inline-flex ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className={`inline-flex will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface DepthStageProps {
  children: ReactNode;
  className?: string;
}

export function DepthStage({ children, className = '' }: DepthStageProps) {
  return (
    <div
      style={{ perspective: '1200px' }}
      className={`relative overflow-x-clip ${className}`}
    >
      {children}
    </div>
  );
}

interface DepthRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function DepthReveal({
  children,
  className = '',
  delay = 0,
}: DepthRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: '1100px' }} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 18, rotateX: 3 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
        style={{ transformOrigin: 'bottom center' }}
      >
        {children}
      </motion.div>
    </div>
  );
}
