import { lazy, Suspense, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { BackToTop } from './components/layout/BackToTop';
import { BackgroundEffects } from './components/layout/BackgroundEffects';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { CustomCursor } from './components/ui/CustomCursor';
import { EasterEggModal } from './components/ui/EasterEggModal';
import { Preloader } from './components/ui/Preloader';
import { HomePage } from './pages/HomePage';

const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({
    default: m.ProjectDetailPage,
  }))
);
const ResumePage = lazy(() =>
  import('./pages/ResumePage').then((m) => ({ default: m.ResumePage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center font-mono text-xs tracking-widest text-[#C4B5FD] uppercase">
      Loading view...
    </div>
  );
}

export function App() {
  const [easterEggOpen, setEasterEggOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="relative flex min-h-screen flex-col text-[#F5F3FF]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#8B5CF6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to content
          </a>

          <Preloader />
          <CustomCursor />
          <ScrollProgress />
          <BackgroundEffects />
          <Navbar onEasterEggUnlock={() => setEasterEggOpen(true)} />

          <div className="flex-1">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route
                  path="/"
                  element={
                    <HomePage
                      onEasterEggUnlock={() => setEasterEggOpen(true)}
                    />
                  }
                />
                <Route
                  path="/about"
                  element={
                    <HomePage
                      initialSection="about"
                      onEasterEggUnlock={() => setEasterEggOpen(true)}
                    />
                  }
                />
                <Route
                  path="/skills"
                  element={
                    <HomePage
                      initialSection="skills"
                      onEasterEggUnlock={() => setEasterEggOpen(true)}
                    />
                  }
                />
                <Route
                  path="/projects"
                  element={
                    <HomePage
                      initialSection="projects"
                      onEasterEggUnlock={() => setEasterEggOpen(true)}
                    />
                  }
                />
                <Route
                  path="/education"
                  element={
                    <HomePage
                      initialSection="education"
                      onEasterEggUnlock={() => setEasterEggOpen(true)}
                    />
                  }
                />
                <Route
                  path="/achievements"
                  element={
                    <HomePage
                      initialSection="achievements"
                      onEasterEggUnlock={() => setEasterEggOpen(true)}
                    />
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <HomePage
                      initialSection="contact"
                      onEasterEggUnlock={() => setEasterEggOpen(true)}
                    />
                  }
                />
                <Route
                  path="/projects/:slug"
                  element={<ProjectDetailPage />}
                />
                <Route path="/resume" element={<ResumePage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </div>

          <Footer />
          <BackToTop />
          <EasterEggModal
            open={easterEggOpen}
            onClose={() => setEasterEggOpen(false)}
          />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
