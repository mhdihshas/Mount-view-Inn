import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EXTERNAL_LINKS, RATINGS, REVIEWS } from '../data/hotel';
import { PageHeaderBand } from '../components/PageHeaderBand';
import { CountUp } from '../components/CountUp';
import { LUXURY_EASE } from '../components/MotionPrimitives';
import { Reveal } from '../components/Reveal';

type SourceFilter = 'all' | 'Booking.com' | 'Google';

const SOURCE_TABS: { id: SourceFilter; label: string }[] = [
  { id: 'all', label: `All (${REVIEWS.length})` },
  {
    id: 'Booking.com',
    label: `Booking.com (${REVIEWS.filter((r) => r.source === 'Booking.com').length})`,
  },
  {
    id: 'Google',
    label: `Google (${REVIEWS.filter((r) => r.source === 'Google').length})`,
  },
];

export function ReviewsPage() {
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');

  const filteredReviews = useMemo(() => {
    if (sourceFilter === 'all') return REVIEWS;
    return REVIEWS.filter((review) => review.source === sourceFilter);
  }, [sourceFilter]);

  const maxBreakdownCount = Math.max(
    ...RATINGS.bookingCom.breakdown.map((item) => item.count)
  );

  return (
    <div className="bg-page">
      <PageHeaderBand
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Reviews' }]}
        title="Guest Ratings & Reviews"
        subtitle="Published scores from Booking.com and Google Maps alongside de-duplicated guest excerpts, including candid feedback on central road location and room amenities."
        aside={
          <div className="flex flex-wrap gap-5 text-[13px] font-medium">
            <a
              href={EXTERNAL_LINKS.bookingCom}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
            >
              Booking.com
              <ArrowUpRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            </a>
            <a
              href={EXTERNAL_LINKS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
            >
              Google Maps
              <ArrowUpRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            </a>
          </div>
        }
      />

      {/* Ratings Monument + Distribution + Sub-ratings */}
      <section className="theme-surface border-b border-hairline bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Booking.com Monument & Distribution */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-hairline pb-6">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                    Booking.com
                  </p>
                  <p className="mt-2 font-serif text-[64px] font-normal leading-none text-ink sm:text-[76px]">
                    <CountUp to={RATINGS.bookingCom.score} decimals={1} />
                    <span className="text-[24px] text-muted"> / 10</span>
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-[16px] font-medium text-gold">
                    {RATINGS.bookingCom.label}
                  </p>
                  <p className="mt-1 text-[13px] text-muted tabular-nums">
                    <CountUp to={RATINGS.bookingCom.reviewCount} /> verified reviews
                  </p>
                </div>
              </div>

              <ul className="mt-8 space-y-4">
                {RATINGS.bookingCom.breakdown.map((row, idx) => {
                  const pct = row.count / maxBreakdownCount;
                  return (
                    <li
                      key={row.label}
                      className="grid grid-cols-[126px_1fr_44px] items-center gap-4 text-[13px]"
                    >
                      <span className="text-ink">
                        {row.label}{' '}
                        <span className="tabular-nums text-muted">({row.scoreRange})</span>
                      </span>
                      <div className="h-[2px] overflow-hidden bg-hairline">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: pct }}
                          viewport={{ once: true, amount: 'some' }}
                          transition={{
                            duration: 0.75,
                            delay: idx * 0.06,
                            ease: LUXURY_EASE,
                          }}
                          className="h-full origin-left bg-gold"
                          aria-hidden="true"
                        />
                      </div>
                      <span className="text-right tabular-nums text-muted">{row.count}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Google Maps + Good to Know */}
            <div className="flex flex-col justify-between gap-10 lg:border-l lg:border-hairline lg:pl-12 lg:col-span-5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                  Google Maps
                </p>
                <p className="mt-2 font-serif text-[64px] font-normal leading-none text-ink sm:text-[72px]">
                  <CountUp to={RATINGS.googleMaps.score} decimals={1} />
                  <span className="text-[24px] text-muted"> / 5</span>
                </p>
                <p className="mt-2 text-[14px] text-muted tabular-nums">
                  Based on <CountUp to={RATINGS.googleMaps.reviewCount} /> Google reviews ·
                  Neighborhood score{' '}
                  <span className="font-medium text-gold">
                    {RATINGS.googleMaps.neighborhoodLocationScore.toFixed(1)}
                  </span>
                </p>
              </div>

              <div className="border-t border-hairline pt-6">
                <h2 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                  Good to know before booking
                </h2>
                <ul className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-muted">
                  <li>Check A/C availability per room — only two categories explicitly list air conditioning.</li>
                  <li>Central main-road location on William Gopallawa Mawatha for quick town access.</li>
                  <li>Cash-only payment on arrival; no credit card required on listed rates.</li>
                  <li>Confirm breakfast options, parking space, and arrival time when booking.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 7 Sub-ratings */}
          <div className="mt-16 border-t border-hairline pt-12">
            <h2 className="font-serif text-[28px] font-normal text-ink">
              Booking.com category scores
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {RATINGS.bookingCom.subRatings.map((item, idx) => (
                <div key={item.label}>
                  <div className="flex items-baseline justify-between gap-4 text-[14px]">
                    <span className="text-muted">{item.label}</span>
                    <span className="font-serif text-[20px] tabular-nums text-ink">
                      {item.score.toFixed(1)}
                    </span>
                  </div>
                  <div className="mt-2 h-px overflow-hidden bg-hairline">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: item.score / 10 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        duration: 0.72,
                        delay: idx * 0.05,
                        ease: LUXURY_EASE,
                      }}
                      className="h-full origin-left bg-gold"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* De-duplicated Guest Quotes */}
      <section className="mx-auto max-w-[1360px] px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              Excerpts
            </p>
            <h2 className="mt-2 font-serif text-[32px] font-normal text-ink sm:text-[38px]">
              Verified guest voices
            </h2>
          </div>

          <div role="tablist" aria-label="Filter reviews by platform" className="flex flex-wrap gap-6">
            {SOURCE_TABS.map((tab) => {
              const isActive = sourceFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSourceFilter(tab.id)}
                  className={`relative cursor-pointer pb-2 text-[13px] font-medium tracking-[0.02em] transition-colors ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.span
                      layoutId="reviews-filter-line"
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-px bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
          {filteredReviews.map((review, index) => (
            <Reveal key={review.id} delay={Math.min(index * 0.03, 0.12)}>
              <article
                className={`flex h-full flex-col justify-between border-b border-hairline pb-8 ${
                  review.candidNote ? 'border-l border-l-clay pl-6' : ''
                }`}
              >
                <div>
                  {review.candidNote && (
                    <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-clay">
                      Candid guest note
                    </p>
                  )}
                  <blockquote className="font-serif text-[20px] font-normal leading-[1.58] text-ink">
                    “{review.quote}”
                  </blockquote>
                </div>

                <footer className="mt-6 flex items-baseline justify-between gap-4 text-[13px] text-muted">
                  <p>
                    <span className="font-medium text-ink">{review.author}</span>
                    {review.country ? ` · ${review.country}` : ''} · {review.dateLabel}
                  </p>
                  <p className="shrink-0 tabular-nums text-gold">
                    {review.source}
                    {review.ratingLabel ? ` · ${review.ratingLabel}` : ''}
                  </p>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
