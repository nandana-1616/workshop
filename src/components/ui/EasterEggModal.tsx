import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Terminal, X } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolio';

interface EasterEggModalProps {
  open: boolean;
  onClose: () => void;
}

export function EasterEggModal({ open, onClose }: EasterEggModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-md no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="easter-egg-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-studio relative w-full max-w-md rounded-3xl border border-[#8B5CF6]/45 p-7 shadow-2xl shadow-[#8B5CF6]/20"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close secret mode"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#5B8CFF]/40 bg-[#5B8CFF]/15 px-3 py-1 font-mono text-[11px] text-[#C4B5FD]">
              <Terminal className="h-3.5 w-3.5 text-[#5B8CFF]" />
              <span>NM.SECRET_SIGNAL</span>
            </div>

            <h3
              id="easter-egg-title"
              className="mt-4 font-display text-2xl font-extrabold text-[#F5F3FF]"
            >
              BEYOND THE CODE.
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              You found the hidden <code className="text-[#C4B5FD]">NM.</code>{' '}
              manifesto! Every great project starts with one spark of curiosity:
              question how things work, experiment boldly, and keep evolving.
            </p>

            <div className="mt-5 rounded-2xl border border-white/10 bg-[#101014]/85 p-4 font-mono text-xs text-slate-300">
              <p className="text-[#8B5CF6]">// developer_motto</p>
              <p className="mt-1 text-[#F5F3FF]">
                &quot;{portfolioConfig.person.tagline}&quot;
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-[#C4B5FD]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Curiosity unlocked</span>
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-[#F5F3FF] px-3.5 py-1.5 font-semibold text-[#101014] hover:bg-[#C4B5FD]"
              >
                Back to exploring
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

