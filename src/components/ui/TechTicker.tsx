import { motion, useReducedMotion } from 'framer-motion';
import { tickerTechnologies } from '../../data/skills';

export function TechTicker() {
  const prefersReducedMotion = useReducedMotion();
  const items = [...tickerTechnologies, ...tickerTechnologies];

  return (
    <div
      aria-label="Technologies and creative focus ticker"
      className="relative overflow-hidden border-y border-white/10 bg-[#24212E]/45 py-4"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#101014] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#101014] to-transparent sm:w-28"
      />

      {prefersReducedMotion ? (
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-4 px-4">
          {tickerTechnologies.map((item) => (
            <span
              key={item}
              className="font-mono text-xs tracking-wider text-[#C4B5FD] uppercase"
            >
              {item}
            </span>
          ))}
        </div>
      ) : (
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="flex w-max items-center gap-8 whitespace-nowrap"
        >
          {items.map((tech, index) => (
            <div key={`${tech}-${index}`} className="flex items-center gap-8">
              <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#C4B5FD] uppercase sm:text-sm">
                {tech}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#5B8CFF]"
              />
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}

