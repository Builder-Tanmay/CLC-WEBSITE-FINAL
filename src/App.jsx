import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ModalProvider } from './context/ModalContext';

import TopBar from './components/layout/TopBar';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import MobileActionBar from './components/layout/MobileActionBar';

import BookingModal from './components/common/BookingModal';
import VideoModal from './components/common/VideoModal';
import ScrollProgress from './components/common/ScrollProgress';
import ScrollToTop from './components/common/ScrollToTop';
import ToTopButton from './components/common/ToTopButton';
import useDocumentMeta from './hooks/useDocumentMeta';

import HomePage from './pages/HomePage';
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage'));
const CentresPage = lazy(() => import('./pages/CentresPage'));
const ParentsCornerPage = lazy(() => import('./pages/ParentsCornerPage'));
const ReviewsPage = lazy(() => import('./pages/ReviewsPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const CentreReviewsPage = lazy(() => import('./pages/CentreReviewsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function AppShell() {
  const { pathname } = useLocation();
  useDocumentMeta(pathname);

  useEffect(() => {
    document.documentElement.classList.add('js');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ModalProvider>
          <ScrollProgress />
          <a className="skip-link" href="#main">
            Skip to main content
          </a>
        <ScrollToTop />
        <TopBar />
        <Header />

        <Suspense fallback={<div className="page-loading" aria-live="polite">Loading...</div>}>
          <div className="route-shell" key={pathname}>
            <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/therapies" element={<Navigate to="/services" replace />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/centres" element={<CentresPage />} />
            <Route path="/parents-corner" element={<ParentsCornerPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/centre-reviews" element={<CentreReviewsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </Suspense>

        <Footer />
        <MobileActionBar />
        <BookingModal />
        <VideoModal />
        <ToTopButton />
      </ModalProvider>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

