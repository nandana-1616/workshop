import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { CreativeVisual } from '../components/ui/CreativeVisual';
import { GlowCard } from '../components/ui/GlowCard';
import { MagneticButton } from '../components/ui/MagneticButton';
import { portfolioConfig } from '../config/portfolio';
import { interests } from '../data/skills';
import { socialLinks } from '../data/socialLinks';

export function AboutSection() {
  const { about, person } = portfolioConfig;

  return (
    <section id="about" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-4xl"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3.5 py-1 font-mono text-[11px] font-medium tracking-[0.2em] text-[#C4B5FD] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5B8CFF]" />
            <span>01 // About</span>
          </div>

          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#F5F3FF] sm:text-5xl lg:leading-[1.05]">
            <span className="block">{about.headingLine1}</span>
            <span className="mt-1 block text-gradient-neon">
              {about.headingLine2}
            </span>
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Asymmetric Column: Editorial Storytelling */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-6 lg:col-span-7"
          >
            <p className="border-l-2 border-[#8B5CF6] pl-5 text-lg leading-relaxed font-medium text-[#F5F3FF] sm:text-xl">
              {person.personalIntro}
            </p>

            <div className="space-y-4 text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Strengths & Quick Interests */}
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <GlowCard className="p-5" hoverLift={false}>
                <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
                  <Sparkles className="h-4 w-4 text-[#8B5CF6]" />
                  <span>Core Strengths</span>
                </div>
                <ul className="space-y-2 text-sm text-slate-200">
                  {about.strengths.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#5B8CFF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlowCard>

              <GlowCard className="p-5" hoverLift={false}>
                <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#5B8CFF] uppercase">
                  <Compass className="h-4 w-4" />
                  <span>Interests</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {interests.map((interest) => (
                    <span
                      key={interest.name}
                      className="rounded-lg border border-white/10 bg-[#101014]/80 px-2.5 py-1 text-xs text-slate-200"
                    >
                      {interest.name}
                    </span>
                  ))}
                </div>
              </GlowCard>
            </div>

            {/* GitHub & LinkedIn Social Links */}
            <div className="flex flex-wrap gap-3 pt-2">
              <MagneticButton strength={0.2}>
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#24212E]/70 px-4 py-2.5 text-sm font-medium text-[#F5F3FF] transition-colors hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/15"
                >
                  <Github className="h-4 w-4 text-[#C4B5FD]" />
                  <span>GitHub (@{person.githubUsername})</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.2}>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#5B8CFF]/40 bg-[#5B8CFF]/10 px-4 py-2.5 text-sm font-medium text-[#F5F3FF] transition-colors hover:border-[#5B8CFF]/80 hover:bg-[#5B8CFF]/20"
                >
                  <Linkedin className="h-4 w-4 text-[#5B8CFF]" />
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C4B5FD]" />
                </a>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Asymmetric Column: Identity Card + Off-White Contrast Block */}
          <div className="space-y-4 lg:col-span-5">
            <GlowCard className="overflow-hidden p-6 sm:p-7">
              <div className="flex items-center gap-4 border-b border-white/10 pb-5">
                <CreativeVisual variant="compact" />
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F5F3FF]">
                    {person.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#C4B5FD]">
                    {person.fullTitle}
                  </p>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-[#5B8CFF]" />
                    <span>{person.location}</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {about.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/10 bg-[#101014]/75 px-4 py-3"
                  >
                    <p className="font-mono text-[10px] font-medium tracking-wider text-slate-400 uppercase">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#F5F3FF]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </GlowCard>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="flex items-center justify-between rounded-2xl bg-[#F5F3FF] px-5 py-4 text-[#101014]"
            >
              <div className="flex items-center gap-2.5 font-mono text-xs font-bold tracking-wider uppercase">
                <GraduationCap className="h-4 w-4 text-[#8B5CF6]" />
                <span>VJCET // B.Tech IT</span>
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#24212E]">
                Evolving Daily
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
