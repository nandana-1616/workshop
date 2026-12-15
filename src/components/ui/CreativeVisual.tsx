import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Sparkles, Terminal } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolio';

interface CreativeVisualProps {
  variant?: 'hero' | 'compact';
  onEasterEggUnlock?: () => void;
}

export function CreativeVisual({
  variant = 'hero',
  onEasterEggUnlock,
}: CreativeVisualProps) {
  const { brand, githubUsername, tagline } = portfolioConfig.person;
  const [tapCount, setTapCount] = useState(0);

  const handleMonogramTap = () => {
    if (!onEasterEggUnlock) return;
    const next = tapCount + 1;
    if (next >= 5) {
      setTapCount(0);
      onEasterEggUnlock();
    } else {
      setTapCount(next);
    }
  };

  if (variant === 'compact') {
    return (
      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#8B5CF6]/45 bg-[#24212E]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,92,246,0.4),transparent_65%),radial-gradient(circle_at_bottom_right,rgba(91,140,255,0.35),transparent_65%)]"
        />
        <span className="relative font-display text-xl font-extrabold tracking-tight text-[#F5F3FF]">
          {brand}
        </span>
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-[390px] sm:max-w-[430px]">
      {/* Futuristic backdrop aura */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-[#8B5CF6]/25 via-transparent to-[#5B8CFF]/25 blur-2xl"
      />

      <div className="glass-studio relative overflow-hidden rounded-[2rem] border border-white/15 p-6 shadow-2xl shadow-[#8B5CF6]/20 sm:p-8">
        {/* Rotating SVG geometric constellation */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 320 320"
          fill="none"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute -top-14 -right-14 h-64 w-64 opacity-50"
        >
          <circle
            cx="160"
            cy="160"
            r="116"
            stroke="url(#nm-futuristic-ring)"
            strokeWidth="1.5"
            strokeDasharray="8 10"
          />
          <circle
            cx="160"
            cy="160"
            r="82"
            stroke="#C4B5FD"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          <circle cx="160" cy="44" r="4" fill="#5B8CFF" />
          <circle cx="276" cy="160" r="3" fill="#8B5CF6" />
          <defs>
            <linearGradient
              id="nm-futuristic-ring"
              x1="0"
              y1="0"
              x2="320"
              y2="320"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#5B8CFF" />
            </linearGradient>
          </defs>
        </motion.svg>

        {/* Studio status bar */}
        <div className="relative flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#C4B5FD]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#5B8CFF]" />
          </div>
          <span className="font-mono text-[11px] tracking-widest text-[#C4B5FD] uppercase">
            @{githubUsername}
          </span>
        </div>

        {/* Expressive Interactive NM. Typography Centerpiece */}
        <div className="relative my-8 flex flex-col items-start">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-3 py-1 font-mono text-[11px] font-medium text-[#C4B5FD]">
            <Sparkles className="h-3 w-3 text-[#C4B5FD]" />
            <span>BEYOND THE CODE.</span>
          </div>

          <button
            type="button"
            onClick={handleMonogramTap}
            title="NM. Creative Mark"
            className="group mt-4 flex items-baseline gap-1 text-left focus:outline-none"
          >
            <span className="font-display text-7xl font-extrabold leading-none tracking-tighter text-[#F5F3FF] transition-transform duration-300 group-hover:scale-[1.03] sm:text-8xl">
              NM
            </span>
            <span className="font-display text-6xl font-extrabold leading-none text-gradient-neon sm:text-7xl">
              .
            </span>
          </button>

          {tapCount > 0 && tapCount < 5 && (
            <span className="mt-1 font-mono text-[10px] text-[#5B8CFF]">
              signal {tapCount}/5...
            </span>
          )}

          <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-300 sm:text-sm">
            {tagline}
          </p>
        </div>

        {/* Asymmetric geometric motif & studio metadata */}
        <div className="relative grid grid-cols-12 gap-3">
          <div className="col-span-8 rounded-xl border border-white/10 bg-[#101014]/90 p-3.5 font-mono text-[11px] text-slate-300">
            <div className="flex items-center gap-1.5 text-[#5B8CFF]">
              <Terminal className="h-3.5 w-3.5" />
              <span>experiment.ts</span>
            </div>
            <p className="mt-1.5 text-slate-400">
              mindset: <span className="text-[#C4B5FD]">&quot;Curious&quot;</span>
            </p>
            <p className="text-slate-400">
              build: <span className="text-[#5B8CFF]">&quot;Meaningful&quot;</span>
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.04 }}
            className="col-span-4 flex flex-col items-center justify-center rounded-xl bg-[#F5F3FF] p-3 text-[#101014] shadow-md"
          >
            <Code2 className="h-5 w-5 text-[#8B5CF6]" />
            <span className="mt-1 font-mono text-[10px] font-bold tracking-wider uppercase">
              IT // B.Tech
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
