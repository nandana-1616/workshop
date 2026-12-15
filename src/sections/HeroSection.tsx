import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  Send,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CreativeVisual } from '../components/ui/CreativeVisual';
import { MagneticButton } from '../components/ui/MagneticButton';
import { TypingText } from '../components/ui/TypingText';
import { portfolioConfig } from '../config/portfolio';
import { socialLinks } from '../data/socialLinks';

interface HeroSectionProps {
  onEasterEggUnlock?: () => void;
}

export function HeroSection({ onEasterEggUnlock }: HeroSectionProps) {
  const { person } = portfolioConfig;

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] scroll-mt-20 flex-col justify-center py-14 sm:py-20 lg:py-24"
    >
      {/* Abstract floating geometric shapes */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -16, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-14 right-12 hidden h-24 w-24 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/5 lg:block"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 14, 0], rotate: [15, 28, 15] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-20 left-8 hidden h-14 w-14 rounded-2xl border border-[#5B8CFF]/30 bg-[#5B8CFF]/5 lg:block"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Oversized Editorial Typography */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <p className="font-mono text-xs font-semibold tracking-[0.26em] text-[#C4B5FD] uppercase">
            {person.brand} — {person.fullTitle}
          </p>

          <h1 className="mt-4 font-display text-5xl font-extrabold tracking-tighter text-[#F5F3FF] uppercase sm:text-7xl lg:text-[5.25rem] lg:leading-[0.94]">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="block"
            >
              BEYOND
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="block text-gradient-neon"
            >
              THE CODE.
            </motion.span>
          </h1>

          <p className="mt-6 font-display text-xl font-bold text-[#F5F3FF] sm:text-2xl">
            I&apos;m {person.name}.
          </p>

          <div className="mt-2 flex min-h-[2rem] flex-wrap items-center gap-2 font-mono text-sm font-medium text-[#5B8CFF] sm:text-base">
            <span className="text-[#8B5CF6]">&gt;_</span>
            <TypingText phrases={person.heroRoles} />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {person.heroDescription}
          </p>

          {/* Magnetic CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2 rounded-xl bg-[#F5F3FF] px-6 py-3.5 text-sm font-bold text-[#101014] shadow-lg shadow-[#8B5CF6]/20 transition-colors hover:bg-[#C4B5FD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#8B5CF6]/45 bg-[#24212E]/80 px-6 py-3.5 text-sm font-semibold text-[#F5F3FF] transition-colors hover:border-[#5B8CFF] hover:bg-[#24212E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                <Send className="h-4 w-4 text-[#C4B5FD]" />
                <span>Let&apos;s Connect</span>
              </button>
            </MagneticButton>

            {person.resumeUrl ? (
              <a
                href={person.resumeUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs font-medium text-slate-400 transition-colors hover:text-[#F5F3FF]"
              >
                <FileText className="h-3.5 w-3.5 text-[#5B8CFF]" />
                <span>Resume</span>
              </a>
            ) : (
              <Link
                to="/resume"
                className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs font-medium text-slate-400 transition-colors hover:text-[#F5F3FF]"
              >
                <FileText className="h-3.5 w-3.5 text-[#5B8CFF]" />
                <span>Resume</span>
              </Link>
            )}
          </div>

          {/* GitHub & LinkedIn Icons */}
          <div className="mt-8 flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-widest text-slate-500 uppercase">
              Profiles
            </span>
            <div className="h-px w-6 bg-white/15" />

            <MagneticButton strength={0.3}>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile (nandana-1616)"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#24212E]/60 px-3.5 py-2 text-xs font-medium text-[#F5F3FF] transition-colors hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/15"
              >
                <Github className="h-4 w-4 text-[#C4B5FD]" />
                <span>GitHub</span>
              </a>
            </MagneticButton>

            <MagneticButton strength={0.3}>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#24212E]/60 px-3.5 py-2 text-xs font-medium text-[#F5F3FF] transition-colors hover:border-[#5B8CFF]/60 hover:bg-[#5B8CFF]/15"
              >
                <Linkedin className="h-4 w-4 text-[#5B8CFF]" />
                <span>LinkedIn</span>
              </a>
            </MagneticButton>
          </div>
        </motion.div>

        {/* Right Column: Typography & Geometric NM. Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.14, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <CreativeVisual variant="hero" onEasterEggUnlock={onEasterEggUnlock} />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="mt-12 flex justify-center lg:mt-16"
      >
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          aria-label="Scroll to About section"
          className="group inline-flex flex-col items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase transition-colors hover:text-[#F5F3FF]"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#24212E]/60 group-hover:border-[#8B5CF6]/60"
          >
            <ArrowDown className="h-3.5 w-3.5 text-[#C4B5FD]" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}
