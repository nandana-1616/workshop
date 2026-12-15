import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { portfolioConfig } from '../../config/portfolio';
import { navItems } from '../../data/navigation';
import { socialLinks } from '../../data/socialLinks';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const { person, footer } = portfolioConfig;

  const handleLinkClick = (sectionId: string) => {
    if (location.pathname === '/') {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: 'smooth' });
      }
      window.history.replaceState(null, '', `/#${sectionId}`);
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#0B0B0F] no-print">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* NM. Brand */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-3 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/45 bg-gradient-to-br from-[#8B5CF6]/25 via-[#24212E] to-[#5B8CFF]/20 font-display text-sm font-extrabold tracking-tight text-[#F5F3FF] transition-transform group-hover:scale-105">
                {person.brand}
              </span>
              <div>
                <p className="font-display text-base font-bold text-[#F5F3FF]">
                  {person.portfolioTitle}
                </p>
                <p className="text-xs text-slate-400">{person.name}</p>
              </div>
            </button>
            <p className="max-w-sm text-xs text-slate-400 sm:text-sm">
              {footer.tagline}
            </p>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className="text-sm text-slate-400 transition-colors hover:text-[#F5F3FF] focus:outline-none focus-visible:text-[#C4B5FD]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* GitHub, LinkedIn & Back to Top */}
          <div className="flex items-center gap-3">
            <motion.a
              whileHover={{ y: -2 }}
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#24212E]/60 text-[#C4B5FD] transition-colors hover:border-[#8B5CF6]/60 hover:text-[#F5F3FF]"
            >
              <Github className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#24212E]/60 text-[#5B8CFF] transition-colors hover:border-[#5B8CFF]/60 hover:text-[#F5F3FF]"
            >
              <Linkedin className="h-4 w-4" />
            </motion.a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-1 inline-flex items-center gap-1.5 rounded-xl bg-[#F5F3FF] px-3.5 py-2 text-xs font-bold text-[#101014] transition-colors hover:bg-[#C4B5FD]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>{footer.copyright}</p>
          <p>Built with React, TypeScript, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
