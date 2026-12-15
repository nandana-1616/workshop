import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { portfolioConfig } from '../../config/portfolio';
import { navItems } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrollPosition } from '../../hooks/useScrollPosition';

interface NavbarProps {
  onEasterEggUnlock?: () => void;
}

export function Navbar({ onEasterEggUnlock }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const { isScrolled } = useScrollPosition(24);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';
  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);
  const { activeSection, setActiveSection } = useActiveSection(
    sectionIds,
    isHomePage
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsOpen(false);

    if (isHomePage) {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.replaceState(null, '', '/#home');
        setActiveSection('home');
        return;
      }
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `/#${sectionId}`);
        setActiveSection(sectionId);
      }
      return;
    }

    navigate(`/#${sectionId}`);
  };

  const handleBrandClick = (e: React.MouseEvent) => {
    if (onEasterEggUnlock) {
      const next = logoClicks + 1;
      if (next >= 5) {
        setLogoClicks(0);
        onEasterEggUnlock();
      } else {
        setLogoClicks(next);
      }
    }
    if (isHomePage) {
      e.preventDefault();
      handleNavClick('home');
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 no-print ${
        isScrolled
          ? 'border-b border-white/10 bg-[#101014]/88 backdrop-blur-xl shadow-lg shadow-black/30'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Logo: NM. */}
        <Link
          to="/#home"
          onClick={handleBrandClick}
          className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          aria-label={`${portfolioConfig.person.name} - BEYOND THE CODE.`}
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/45 bg-gradient-to-br from-[#8B5CF6]/25 via-[#24212E] to-[#5B8CFF]/20 font-display text-sm font-extrabold tracking-tight text-[#F5F3FF] shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:border-[#C4B5FD]">
            {portfolioConfig.person.brand}
          </span>
          <div className="hidden flex-col sm:flex">
            <span className="text-xs font-bold tracking-wider text-[#F5F3FF] uppercase">
              {portfolioConfig.person.name}
            </span>
            <span className="font-mono text-[10px] tracking-widest text-[#C4B5FD]/80 uppercase">
              {portfolioConfig.person.portfolioTitle}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = isHomePage && activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                    isActive
                      ? 'text-[#F5F3FF]'
                      : 'text-slate-400 hover:text-[#F5F3FF]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-[#8B5CF6]/35 bg-[#8B5CF6]/15"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#24212E]/70 text-[#F5F3FF] transition-colors hover:border-[#8B5CF6]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] md:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden border-b border-white/10 bg-[#101014]/95 backdrop-blur-xl md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {navItems.map((item) => {
                const isActive = isHomePage && activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#F5F3FF]'
                          : 'text-slate-300 hover:bg-white/[0.05] hover:text-[#F5F3FF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#5B8CFF]" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
