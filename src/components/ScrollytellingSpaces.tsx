import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ALL_DISTANCES, IMAGES } from '../data/hotel';
import { LUXURY_EASE } from './MotionPrimitives';
import { ShutterImage } from './ShutterImage';

const nearbyDining = ALL_DISTANCES.filter((d) => d.category === 'dining');

interface Chapter {
  id: string;
  number: string;
  title: string;
  body: string;
  image: {
    src: string;
    alt: string;
    caption: string;
    cropTerrace?: boolean;
  };
  extra?: 'dining' | 'distances';
}

const CHAPTERS: Chapter[] = [
  {
    id: 'kitchen',
    number: '01',
    title: 'Private kitchenettes across every room.',
    body: 'Each listed room category includes a private kitchen setup with electric kettle, refrigerator, and dining area — practical for morning tea before early hill-country trains or simple meals in.',
    image: {
      src: IMAGES.kitchen.src,
      alt: IMAGES.kitchen.alt,
      caption: 'Kitchenette counter, refrigerator, cabinetry, and dining area.',
    },
    extra: 'dining',
  },
  {
    id: 'terrace',
    number: '02',
    title: 'Terrace outlook over Deiyannewela.',
    body: 'Step out onto the shared terrace for daylight and views across neighboring rooftops toward Kandy’s wooded hills, paired with seating and outdoor furniture.',
    image: {
      src: IMAGES.terraceView.src,
      alt: IMAGES.terraceView.alt,
      caption: 'Daylight view toward Kandy’s green hillside from the terrace.',
      cropTerrace: true,
    },
  },
  {
    id: 'access',
    number: '03',
    title: 'Central Kandy access on foot.',
    body: 'Positioned off William Gopallawa Mawatha with free gated on-site parking (reserve ahead), putting rail transit, parks, and Kandy’s cultural landmarks within short reach.',
    image: {
      src: IMAGES.exteriorFront.src,
      alt: IMAGES.exteriorFront.alt,
      caption: 'Gated street entrance and driveway parking on William Gopallawa Mawatha.',
    },
    extra: 'distances',
  },
];

export function ScrollytellingSpaces() {
  const [activeIdx, setActiveIdx] = useState(0);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-chapter-idx'));
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        });
      },
      { rootMargin: '-32% 0px -38% 0px', threshold: 0.1 }
    );

    blockRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const currentChapter = CHAPTERS[activeIdx];

  return (
    <section
      aria-label="Spaces and Kandy access"
      className="theme-surface border-y border-hairline bg-botanical py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        <div className="mb-12 max-w-[60ch]">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
            <span aria-hidden="true" className="h-px w-7 bg-terracotta" />
            Spaces & Surroundings
          </p>
          <h2 className="mt-3 font-serif text-[34px] font-normal leading-tight tracking-[-0.02em] text-ink sm:text-[44px]">
            Built around how travelers stay in Kandy.
          </h2>
        </div>

        {/* Desktop Scrollytelling */}
        <div className="hidden gap-14 lg:grid lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-5">
            {CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={chapter.id}
                  ref={(el) => {
                    blockRefs.current[idx] = el;
                  }}
                  data-chapter-idx={idx}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIdx(idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`cursor-pointer border-l-2 py-6 pl-6 transition-all duration-300 ${
                    isActive
                      ? 'border-terracotta opacity-100'
                      : 'border-hairline opacity-60 hover:opacity-90'
                  }`}
                >
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-terracotta tabular-nums">
                    {chapter.number}
                  </p>
                  <h3 className="mt-2 font-serif text-[26px] font-normal leading-snug text-ink">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-muted">{chapter.body}</p>

                  {chapter.extra === 'dining' && (
                    <p className="mt-4 text-[13px] leading-relaxed text-muted">
                      No on-site restaurant. Nearby:{' '}
                      {nearbyDining.map((d, i) => (
                        <span key={d.name}>
                          <span className="font-medium text-ink">
                            {d.name.replace(/ \(.*\)/, '')}
                          </span>{' '}
                          ({d.distance})
                          {i < nearbyDining.length - 2
                            ? ', '
                            : i === nearbyDining.length - 2
                              ? ', and '
                              : '.'}
                        </span>
                      ))}
                    </p>
                  )}

                  {chapter.extra === 'distances' && (
                    <dl className="mt-5 divide-y divide-hairline border-y border-hairline text-[13px]">
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-muted">Kandy Railway Station</dt>
                        <dd className="tabular-nums font-semibold text-accent-emerald dark:text-gold">
                          850 m
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-muted">Temple of the Sacred Tooth Relic</dt>
                        <dd className="tabular-nums font-semibold text-accent-emerald dark:text-gold">
                          ~1.7 km*
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-muted">Kandy Lake</dt>
                        <dd className="tabular-nums font-semibold text-accent-emerald dark:text-gold">
                          2.6 km
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-muted">Royal Botanic Gardens</dt>
                        <dd className="tabular-nums font-semibold text-accent-emerald dark:text-gold">
                          4.7 km
                        </dd>
                      </div>
                    </dl>
                  )}
                </div>
              );
            })}

            <div className="pt-2 pl-6">
              <Link
                to="/location"
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-accent-emerald underline decoration-terracotta/50 underline-offset-8 transition-colors hover:text-terracotta dark:text-gold"
              >
                Open full map & distances
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Sticky Right Framed Photo Viewer */}
          <div className="lg:sticky lg:top-28 lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-photo-mat shadow-[0_24px_56px_-28px_rgba(11,18,15,0.5)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentChapter.id}
                  initial={{ opacity: 0, clipPath: 'inset(8% 0% 0% 0%)', scale: 1.04 }}
                  animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: LUXURY_EASE }}
                  className="h-full w-full"
                >
                  <img
                    src={currentChapter.image.src}
                    alt={currentChapter.image.alt}
                    className={`h-full w-full contrast-[1.05] saturate-[1.08] ${
                      currentChapter.image.cropTerrace
                        ? 'origin-top-left scale-[1.24] object-cover object-[18%_28%]'
                        : 'object-cover object-center'
                    }`}
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 rounded-[8px] border border-white/15 bg-[#0B120F]/72 px-4 py-2.5 text-[12px] text-[#F5F1E8] backdrop-blur-md">
                <span>{currentChapter.image.caption}</span>
                <span className="shrink-0 font-semibold text-[#D6B265] tabular-nums">
                  {currentChapter.number} / 03
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="space-y-12 lg:hidden">
          {CHAPTERS.map((chapter) => (
            <article key={chapter.id} className="space-y-4">
              <ShutterImage
                src={chapter.image.src}
                alt={chapter.image.alt}
                className="aspect-[4/3] rounded-[10px] bg-photo-mat shadow-lg"
                imgClassName={`h-full w-full contrast-[1.05] saturate-[1.08] ${
                  chapter.image.cropTerrace
                    ? 'origin-top-left scale-[1.24] object-cover object-[18%_28%]'
                    : 'object-cover object-center'
                }`}
              />
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-terracotta tabular-nums">
                  {chapter.number}
                </p>
                <h3 className="mt-1.5 font-serif text-[25px] font-normal text-ink">
                  {chapter.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{chapter.body}</p>
              </div>
              {chapter.extra === 'dining' && (
                <p className="text-[13px] text-muted">
                  No on-site restaurant. Nearby:{' '}
                  {nearbyDining.map((d, i) => (
                    <span key={d.name}>
                      <span className="font-medium text-ink">
                        {d.name.replace(/ \(.*\)/, '')}
                      </span>{' '}
                      ({d.distance})
                      {i < nearbyDining.length - 1 ? ', ' : '.'}
                    </span>
                  ))}
                </p>
              )}
              {chapter.extra === 'distances' && (
                <dl className="divide-y divide-hairline border-y border-hairline text-[13px]">
                  <div className="flex justify-between py-2.5">
                    <dt className="text-muted">Kandy Railway Station</dt>
                    <dd className="tabular-nums font-semibold text-accent-emerald dark:text-gold">850 m</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-muted">Temple of the Sacred Tooth Relic</dt>
                    <dd className="tabular-nums font-semibold text-accent-emerald dark:text-gold">~1.7 km*</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-muted">Kandy Lake</dt>
                    <dd className="tabular-nums font-semibold text-accent-emerald dark:text-gold">2.6 km</dd>
                  </div>
                </dl>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
