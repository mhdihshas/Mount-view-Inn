import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  ALL_DISTANCES,
  DETAILED_FACILITIES,
  FACILITIES_NOT_AVAILABLE,
  GALLERY_PHOTOS,
} from '../data/hotel';
import { PageHeaderBand } from '../components/PageHeaderBand';
import { Reveal } from '../components/Reveal';
import { CountUp } from '../components/CountUp';
import { LUXURY_EASE } from '../components/MotionPrimitives';

type GalleryFilter = 'all' | 'rooms' | 'property';

const GALLERY_TABS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: `All (${GALLERY_PHOTOS.length})` },
  {
    id: 'rooms',
    label: `Rooms (${GALLERY_PHOTOS.filter((p) => p.category === 'rooms').length})`,
  },
  {
    id: 'property',
    label: `Property & Spaces (${GALLERY_PHOTOS.filter((p) => p.category === 'property').length})`,
  },
];

const nearbyDining = ALL_DISTANCES.filter((item) => item.category === 'dining');

export function FacilitiesPage() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxState, setLightboxState] = useState<{ index: number; direction: number } | null>(
    null
  );

  const visiblePhotos = useMemo(() => {
    if (filter === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === filter);
  }, [filter]);

  const closeLightbox = useCallback(() => setLightboxState(null), []);

  const showPrev = useCallback(() => {
    setLightboxState((current) => {
      if (current === null) return null;
      return {
        index: (current.index - 1 + visiblePhotos.length) % visiblePhotos.length,
        direction: -1,
      };
    });
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setLightboxState((current) => {
      if (current === null) return null;
      return {
        index: (current.index + 1) % visiblePhotos.length,
        direction: 1,
      };
    });
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (lightboxState === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxState, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxState !== null ? visiblePhotos[lightboxState.index] : null;

  return (
    <div className="bg-page">
      <PageHeaderBand
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Facilities' }]}
        title="Facilities & Gallery"
        subtitle="Verified amenities, twelve real photographs of the inn and rooms, and a clear note on what is not offered on site."
        aside={
          <div className="border-l border-gold/60 pl-4">
            <p className="font-serif text-[32px] font-normal leading-none text-gold">
              <CountUp to={GALLERY_PHOTOS.length} />
            </p>
            <p className="mt-1 text-[12px] text-muted">Property & room photos</p>
          </div>
        }
      >
        <div
          role="tablist"
          aria-label="Filter photo gallery"
          className="flex flex-wrap gap-6 border-t border-hairline pt-6"
        >
          {GALLERY_TABS.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setFilter(tab.id);
                  setLightboxState(null);
                }}
                className={`relative cursor-pointer pb-2 text-[13px] font-medium tracking-[0.02em] transition-colors ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="gallery-filter-line"
                    transition={{ duration: 0.3, ease: LUXURY_EASE }}
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-px bg-gold"
                  />
                )}
              </button>
            );
          })}
        </div>
      </PageHeaderBand>

      {/* Borderless Natural-Ratio Masonry Gallery */}
      <section className="mx-auto max-w-[1360px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
        <div className="columns-1 gap-8 space-y-10 sm:columns-2 lg:columns-3">
          {visiblePhotos.map((photo, index) => {
            const isTerrace = photo.id === 'terrace-view';
            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.03, 0.16), ease: LUXURY_EASE }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setLightboxState({ index, direction: 0 })}
                  className="group block w-full cursor-pointer text-left"
                  aria-label={`Open ${photo.title} in full view`}
                >
                  <div className="relative overflow-hidden bg-photo-mat">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      className={`h-auto w-full contrast-[1.04] brightness-[0.95] transition-transform duration-700 ease-out dark:brightness-[0.88] ${
                        isTerrace
                          ? 'origin-top-left scale-[1.24] object-cover group-hover:scale-[1.28]'
                          : 'object-cover group-hover:scale-[1.03]'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span className="pointer-events-none absolute right-3 bottom-3 text-[12px] font-medium tracking-[0.06em] text-[#F4F0E8] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      View
                    </span>
                  </div>
                  <figcaption className="mt-3">
                    <span className="block font-serif text-[18px] font-normal text-ink transition-colors group-hover:text-gold">
                      {photo.title}
                    </span>
                    <span className="mt-1 block text-[12px] leading-relaxed text-muted">
                      {photo.caption}
                    </span>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </section>

      {/* Grouped Facilities Checklist */}
      <section className="theme-surface border-y border-hairline bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-[60ch]">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              Amenities
            </p>
            <h2 className="mt-3 font-serif text-[32px] font-normal leading-tight text-ink sm:text-[40px]">
              Verified amenities checklist
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {DETAILED_FACILITIES.map((group, idx) => (
              <Reveal key={group.category} delay={Math.min(idx * 0.03, 0.14)}>
                <div className="border-t border-hairline pt-6">
                  <h3 className="font-serif text-[21px] font-normal text-ink">
                    {group.category}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-muted">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Not Available + Nearby External Dining */}
      <section className="mx-auto max-w-[1360px] px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-[28px] font-normal text-ink">
              Not available on site
            </h2>
            <p className="mt-2.5 text-[14px] text-muted">
              The following items are not listed at Mount View Inn:
            </p>
            <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
              {FACILITIES_NOT_AVAILABLE.map((item) => (
                <li key={item} className="flex items-center gap-3 py-4 text-[14px] text-ink">
                  <X className="h-4 w-4 shrink-0 text-clay" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-serif text-[28px] font-normal text-ink">
              Nearby external dining
            </h2>
            <p className="mt-2.5 text-[14px] text-muted">
              Short walking distance from the property:
            </p>
            <dl className="mt-6 divide-y divide-hairline border-y border-hairline">
              {nearbyDining.map((place) => (
                <div
                  key={place.name}
                  className="flex items-baseline justify-between gap-4 py-4 text-[14px]"
                >
                  <dt className="text-ink">{place.name}</dt>
                  <dd className="shrink-0 font-serif text-[18px] tabular-nums text-gold">
                    {place.distance}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 border-l border-gold/60 pl-4 text-[13px] leading-relaxed text-muted">
              Google Maps lists free breakfast, while Booking.com sample room rates do not show
              it included. Confirm breakfast options when booking.
            </p>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxState !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080A]/94 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${activePhoto.title} photo viewer`}
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              className="relative flex max-h-[92vh] w-full max-w-[1060px] flex-col overflow-hidden bg-[#0E1115]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 text-[#F4F0E8]">
                <p className="text-[12px] uppercase tracking-[0.14em] tabular-nums text-[#9A9E99]">
                  {lightboxState.index + 1} / {visiblePhotos.length}
                </p>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#F4F0E8] transition-colors hover:border-[#C6A972] hover:text-[#C6A972]"
                  aria-label="Close photo viewer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex flex-1 items-center justify-center overflow-hidden px-3 py-6 sm:px-16">
                <button
                  type="button"
                  onClick={showPrev}
                  className="absolute left-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-[#F4F0E8] backdrop-blur-sm transition-colors hover:border-[#C6A972] hover:text-[#C6A972]"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    initial={{ opacity: 0, x: lightboxState.direction * 32 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: lightboxState.direction * -32 }}
                    transition={{ duration: 0.28, ease: LUXURY_EASE }}
                    className="max-h-[68vh] w-auto max-w-full object-contain"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={showNext}
                  className="absolute right-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-[#F4F0E8] backdrop-blur-sm transition-colors hover:border-[#C6A972] hover:text-[#C6A972]"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="border-t border-white/10 px-6 py-4 text-[#F4F0E8]">
                <p className="font-serif text-[19px] font-normal text-[#F4F0E8]">
                  {activePhoto.title}
                </p>
                <p className="mt-1 text-[13px] text-[#9A9E99]">{activePhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
