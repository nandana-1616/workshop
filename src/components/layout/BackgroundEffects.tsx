import { motion } from 'framer-motion';

export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#101014] no-print"
    >
      {/* Futuristic subtle digital grid */}
      <div className="absolute inset-0 bg-grid-futuristic [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_84%)]" />

      {/* Electric violet glow */}
      <motion.div
        animate={{
          x: [0, 30, -14, 0],
          y: [0, 20, -10, 0],
          scale: [1, 1.05, 0.97, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-44 -left-32 h-[500px] w-[500px] rounded-full bg-[#8B5CF6]/16 blur-[140px]"
      />

      {/* Neon blue glow */}
      <motion.div
        animate={{
          x: [0, -24, 16, 0],
          y: [0, -16, 20, 0],
          scale: [1, 0.95, 1.06, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-28 -right-36 h-[460px] w-[460px] rounded-full bg-[#5B8CFF]/14 blur-[140px]"
      />

      {/* Deep charcoal-lavender bottom aura */}
      <div className="absolute bottom-0 left-1/2 h-[320px] w-[640px] -translate-x-1/2 rounded-full bg-[#24212E]/75 blur-[130px]" />
    </div>
  );
}
