import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { TechTicker } from '../components/ui/TechTicker';
import { AboutSection } from '../sections/AboutSection';
import { AchievementsSection } from '../sections/AchievementsSection';
import { ContactSection } from '../sections/ContactSection';
import { EducationSection } from '../sections/EducationSection';
import { HeroSection } from '../sections/HeroSection';
import { InterestsSection } from '../sections/InterestsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { SkillsSection } from '../sections/SkillsSection';

interface HomePageProps {
  initialSection?: string;
  onEasterEggUnlock?: () => void;
}

export function HomePage({ initialSection, onEasterEggUnlock }: HomePageProps) {
  const location = useLocation();

  useEffect(() => {
    const hashId = location.hash ? location.hash.replace('#', '') : '';
    const targetId = hashId || initialSection;

    if (!targetId) return;

    const timer = window.setTimeout(() => {
      if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [location.hash, initialSection]);

  return (
    <main id="main-content">
      <HeroSection onEasterEggUnlock={onEasterEggUnlock} />
      <TechTicker />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <AchievementsSection />
      <InterestsSection />
      <ContactSection />
    </main>
  );
}
