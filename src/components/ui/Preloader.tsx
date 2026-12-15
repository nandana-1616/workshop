import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { portfolioConfig } from '../../config/portfolio';

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('nm_preloader_seen');
  });

  useEffect(() => {
    if (!visible) return;
    if (prefersReducedMotion) {
      sessionStorage.setItem('nm_preloader_seen', '1');
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      sessionStorage.setItem('nm_preloader_seen', '1');
      setVisible(false);
    }, 1050);

    return () => window.clearTimeout(timer);
  }, [visible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="nm-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Loading portfolio"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#101014] px-6 no-print"
        >
          <div className="relative flex flex-col items-center">
            {/* Subtle glowing orbit ring */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.05, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="absolute -inset-8 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/5 blur-sm"
            />

            {/* Animated NM. monogram */}
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="relative flex items-baseline gap-1 font-display text-5xl font-extrabold tracking-tight text-[#F5F3FF] sm:text-6xl"
            >
              <span>NM</span>
              <motion.span
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 0.9, repeat: Infinity }}
                className="text-[#8B5CF6]"
              >
                .
              </motion.span>
            </motion.div>

            {/* Minimal progress line */}
            <div className="mt-5 h-[2px] w-36 overflow-hidden rounded-full bg-[#24212E]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#5B8CFF]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="mt-3 font-mono text-[11px] tracking-[0.25em] text-[#C4B5FD]/80 uppercase"
            >
              {portfolioConfig.person.portfolioTitle}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

