/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackgroundFlow } from './components/BackgroundFlow';
import { PageTransition, ScrollProgressHairline } from './components/PageTransition';
import { HomePage } from './pages/HomePage';
import { SkillsPage } from './pages/SkillsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { EducationPage } from './pages/EducationPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { CertificationsPage } from './pages/CertificationsPage';
import { ContactPage } from './pages/ContactPage';

import { ThemeProvider } from './context/ThemeContext';

const ROUTE_ORDER = ['/', '/skills', '/projects', '/education', '/experience', '/certifications', '/contact'];

function AnimatedRoutes() {
  const location = useLocation();
  const prevIndexRef = useRef<number>(ROUTE_ORDER.indexOf(location.pathname));
  const currentIndex = ROUTE_ORDER.indexOf(location.pathname);
  const direction =
    prevIndexRef.current === -1 || currentIndex === -1
      ? 1
      : currentIndex >= prevIndexRef.current
        ? 1
        : -1;

  useEffect(() => {
    prevIndexRef.current = currentIndex;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, currentIndex]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition direction={direction}>
              <HomePage />
            </PageTransition>
          }
        />
        <Route path="/about" element={<Navigate to="/" replace />} />
        <Route
          path="/skills"
          element={
            <PageTransition direction={direction}>
              <SkillsPage />
            </PageTransition>
          }
        />
        <Route
          path="/projects"
          element={
            <PageTransition direction={direction}>
              <ProjectsPage />
            </PageTransition>
          }
        />
        <Route
          path="/education"
          element={
            <PageTransition direction={direction}>
              <EducationPage />
            </PageTransition>
          }
        />
        <Route
          path="/experience"
          element={
            <PageTransition direction={direction}>
              <ExperiencePage />
            </PageTransition>
          }
        />
        <Route
          path="/certifications"
          element={
            <PageTransition direction={direction}>
              <CertificationsPage />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition direction={direction}>
              <ContactPage />
            </PageTransition>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
          <div className="relative flex min-h-screen flex-col bg-canvas text-ink overflow-x-clip transition-colors duration-250">
            <BackgroundFlow />
            <ScrollProgressHairline />
            <Navbar />

            <main className="relative z-10 flex flex-1 flex-col">
              <AnimatedRoutes />
            </main>

            <Footer />
          </div>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}
