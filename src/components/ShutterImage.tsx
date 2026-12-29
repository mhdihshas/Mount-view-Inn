import { motion, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE } from './MotionPrimitives';

interface ShutterImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  imgClassName?: string;
  immediate?: boolean;
  delay?: number;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ShutterImage({
  src,
  alt,
  width,
  height,
  className = '',
  imgClassName = 'h-full w-full object-cover object-center',
  immediate = false,
  delay = 0,
  loading = 'lazy',
  fetchPriority,
}: ShutterImageProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          fetchPriority={fetchPriority}
          className={imgClassName}
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.7 }}
      {...(immediate
        ? { animate: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 } }
        : {
            whileInView: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 },
            viewport: { once: true, amount: 'some' },
          })}
      transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        initial={{ scale: 1.08 }}
        {...(immediate
          ? { animate: { scale: 1 } }
          : {
              whileInView: { scale: 1 },
              viewport: { once: true, amount: 'some' },
            })}
        transition={{ duration: 1.05, delay, ease: LUXURY_EASE }}
        className={imgClassName}
      />
    </motion.div>
  );
}
