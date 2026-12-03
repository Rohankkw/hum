import { lazy, Suspense, useEffect, useRef, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ArchitecturalCursor } from './components/ArchitecturalCursor';
import HomePage from './pages/HomePage';
import { EASE_OUT_BEZIER } from './animations/motion';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const DevelopmentsPage = lazy(() => import('./pages/DevelopmentsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const PresencePage = lazy(() => import('./pages/PresencePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageFallback() {
  return (
    <div className="min-h-[60vh] bg-[#141311] pt-36 text-center text-sm tracking-[0.14em] text-[#C8C1B4] uppercase">
      Loading...
    </div>
  );
}

function RouteEnter({
  animateOnMount,
  children,
}: {
  animateOnMount: boolean;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  if (!animateOnMount) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, transform: 'translateY(6px)' }
      }
      animate={
        reduceMotion
          ? { opacity: 1 }
          : { opacity: 1, transform: 'translateY(0px)' }
      }
      transition={{ duration: 0.18, ease: EASE_OUT_BEZIER }}
    >
      {children}
    </motion.div>
  );
}

function AppRoutes() {
  const location = useLocation();
  const hasNavigatedRef = useRef(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    hasNavigatedRef.current = true;
  }, [location.pathname]);

  const animateOnMount = hasNavigatedRef.current;

  return (
    <Suspense fallback={<PageFallback />}>
      <Routes location={location}>
        <Route
          path="/"
          element={
            <RouteEnter key="home" animateOnMount={animateOnMount}>
              <HomePage />
            </RouteEnter>
          }
        />
        <Route
          path="/about"
          element={
            <RouteEnter key="about" animateOnMount={animateOnMount}>
              <AboutPage />
            </RouteEnter>
          }
        />
        <Route
          path="/developments"
          element={
            <RouteEnter key="developments" animateOnMount={animateOnMount}>
              <DevelopmentsPage />
            </RouteEnter>
          }
        />
        <Route
          path="/projects/:slug"
          element={
            <RouteEnter key={location.pathname} animateOnMount={animateOnMount}>
              <ProjectDetailPage />
            </RouteEnter>
          }
        />
        <Route
          path="/presence"
          element={
            <RouteEnter key="presence" animateOnMount={animateOnMount}>
              <PresencePage />
            </RouteEnter>
          }
        />
        <Route
          path="/contact"
          element={
            <RouteEnter key="contact" animateOnMount={animateOnMount}>
              <ContactPage />
            </RouteEnter>
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <RouteEnter key="privacy" animateOnMount={animateOnMount}>
              <LegalPage kind="privacy" />
            </RouteEnter>
          }
        />
        <Route
          path="/terms"
          element={
            <RouteEnter key="terms" animateOnMount={animateOnMount}>
              <LegalPage kind="terms" />
            </RouteEnter>
          }
        />
        <Route
          path="*"
          element={
            <RouteEnter key="not-found" animateOnMount={animateOnMount}>
              <NotFoundPage />
            </RouteEnter>
          }
        />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ArchitecturalCursor />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
