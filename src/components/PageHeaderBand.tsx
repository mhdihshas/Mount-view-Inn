import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LUXURY_EASE, MaskedHeading } from './MotionPrimitives';
import { KandyContourArt } from './KandyContourArt';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderBandProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  subtitle?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}

export function PageHeaderBand({
  breadcrumbs,
  title,
  subtitle,
  aside,
  children,
}: PageHeaderBandProps) {
  return (
    <section className="theme-surface relative overflow-hidden bg-emerald-band pt-32 pb-14 text-[#F5F1E8] sm:pt-36 lg:pt-40 lg:pb-16">
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 86% 12%, rgba(214, 178, 101, 0.16), transparent 48%), radial-gradient(ellipse at 10% 95%, rgba(184, 90, 60, 0.15), transparent 46%)',
        }}
      />

      {/* Faint Kandy topographic contour SVG accent */}
      <KandyContourArt className="absolute -right-24 -bottom-16 h-[320px] w-[540px] text-[#D6B265]/[0.11]" />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        <nav
          aria-label="Breadcrumb"
          className="mb-7 flex flex-wrap items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#B9C6BE]"
        >
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <span key={`${crumb.label}-${index}`} className="inline-flex items-center gap-2">
                {crumb.to && !isLast ? (
                  <Link to={crumb.to} className="transition-colors hover:text-[#D6B265]">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={isLast ? 'text-[#F5F1E8]' : ''}>{crumb.label}</span>
                )}
                {!isLast && <span aria-hidden="true" className="opacity-45">/</span>}
              </span>
            );
          })}
        </nav>

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[66ch]">
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, ease: LUXURY_EASE }}
              className="mb-5 h-[2px] w-12 origin-left bg-[#D97E5F]"
            />
            <MaskedHeading
              as="h1"
              immediate
              lines={[title]}
              className="font-serif text-[38px] font-normal leading-[1.08] tracking-[-0.02em] text-[#F5F1E8] sm:text-[50px] lg:text-[56px]"
            />
            {subtitle && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: LUXURY_EASE }}
                className="mt-5 text-[15px] leading-relaxed text-[#D0DCD4] sm:text-[16px]"
              >
                {subtitle}
              </motion.div>
            )}
          </div>

          {aside && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: LUXURY_EASE }}
              className="lg:shrink-0"
            >
              {aside}
            </motion.div>
          )}
        </div>

        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
