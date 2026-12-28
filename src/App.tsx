import { lazy, Suspense, type ReactNode } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Layout } from './components/Layout';
import { LUXURY_EASE } from './components/MotionPrimitives';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((mod) => ({ default: mod.HomePage }))
);
const RoomsPage = lazy(() =>
  import('./pages/RoomsPage').then((mod) => ({ default: mod.RoomsPage }))
);
const RoomDetailPage = lazy(() =>
  import('./pages/RoomDetailPage').then((mod) => ({ default: mod.RoomDetailPage }))
);
const FacilitiesPage = lazy(() =>
  import('./pages/FacilitiesPage').then((mod) => ({ default: mod.FacilitiesPage }))
);
const LocationPage = lazy(() =>
  import('./pages/LocationPage').then((mod) => ({ default: mod.LocationPage }))
);
const ReviewsPage = lazy(() =>
  import('./pages/ReviewsPage').then((mod) => ({ default: mod.ReviewsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((mod) => ({ default: mod.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center bg-page text-[13px] tracking-[0.14em] text-muted uppercase"
      aria-live="polite"
    >
      <span className="inline-flex items-center gap-3">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" aria-hidden="true" />
        Loading
      </span>
    </div>
  );
}

function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.32, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<RouteFallback />}>
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <HomePage />
              </PageTransition>
            }
          />
          <Route
            path="/rooms"
            element={
              <PageTransition>
                <RoomsPage />
              </PageTransition>
            }
          />
          <Route
            path="/rooms/:slug"
            element={
              <PageTransition>
                <RoomDetailPage />
              </PageTransition>
            }
          />
          <Route
            path="/facilities"
            element={
              <PageTransition>
                <FacilitiesPage />
              </PageTransition>
            }
          />
          <Route
            path="/location"
            element={
              <PageTransition>
                <LocationPage />
              </PageTransition>
            }
          />
          <Route
            path="/reviews"
            element={
              <PageTransition>
                <ReviewsPage />
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition>
                <ContactPage />
              </PageTransition>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFoundPage />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Layout>
          <AnimatedRoutes />
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
