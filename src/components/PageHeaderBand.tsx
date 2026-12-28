import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LUXURY_EASE, MaskedHeading } from './MotionPrimitives';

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
    <section className="theme-surface border-b border-hairline bg-page pt-28 pb-12 sm:pt-32 lg:pt-36 lg:pb-14">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-muted"
        >
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <span key={`${crumb.label}-${index}`} className="inline-flex items-center gap-2">
                {crumb.to && !isLast ? (
                  <Link to={crumb.to} className="transition-colors hover:text-gold">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={isLast ? 'text-ink' : ''}>{crumb.label}</span>
                )}
                {!isLast && <span aria-hidden="true" className="opacity-40">/</span>}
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
              className="mb-5 h-px w-12 origin-left bg-gold"
            />
            <MaskedHeading
              as="h1"
              immediate
              lines={[title]}
              className="font-serif text-[38px] font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-[50px] lg:text-[56px]"
            />
            {subtitle && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: LUXURY_EASE }}
                className="mt-5 text-[15px] leading-relaxed text-muted sm:text-[16px]"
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
