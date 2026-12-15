import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BellRing,
  CheckCircle2,
  Github,
  MapPin,
  Navigation,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { MagneticButton } from '../components/ui/MagneticButton';
import { SectionHeading } from '../components/ui/SectionHeading';
import { projects } from '../data/projects';
import { socialLinks } from '../data/socialLinks';

function ProjectAnimatedPreview({ projectId }: { projectId: string }) {
  if (projectId === 'smartcart-ai') {
    return (
      <div className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-[#8B5CF6]/30 bg-[#101014]/90 p-5">
        <div
          aria-hidden="true"
          className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#8B5CF6]/20 blur-2xl"
        />

        <div className="relative flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-3 py-1 font-mono text-[10px] text-[#C4B5FD]">
            <Sparkles className="h-3 w-3" />
            <span>AI_PLANNER.LIVE</span>
          </div>
          <ShoppingBag className="h-4 w-4 text-[#C4B5FD]" />
        </div>

        <div className="relative my-5 space-y-2.5">
          {[
            { label: 'Budget Optimization', tag: 'Within Plan' },
            { label: 'Festival & Seasonal Picks', tag: 'Curated' },
            { label: 'Smart Reminder Queue', tag: 'Scheduled' },
          ].map((row, idx) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 * idx, duration: 0.4 }}
              whileHover={{ x: 4 }}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#24212E]/75 px-3.5 py-2.5 text-xs"
            >
              <span className="font-medium text-[#F5F3FF]">{row.label}</span>
              <span className="rounded-md bg-[#8B5CF6]/20 px-2 py-0.5 font-mono text-[10px] text-[#C4B5FD]">
                {row.tag}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="relative flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>OPENAI + EXPRESS + MONGODB</span>
          <span className="text-[#8B5CF6]">● ACTIVE PREVIEW</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-[#5B8CFF]/30 bg-[#101014]/90 p-5">
      <div
        aria-hidden="true"
        className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-[#5B8CFF]/20 blur-2xl"
      />

      <div className="relative flex items-center justify-between">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#5B8CFF]/35 bg-[#5B8CFF]/15 px-3 py-1 font-mono text-[10px] text-[#93C5FD]">
          <Navigation className="h-3 w-3" />
          <span>ROUTE_RADAR.SYS</span>
        </div>
        <BellRing className="h-4 w-4 text-[#5B8CFF]" />
      </div>

      {/* Animated Route & Proximity Radar */}
      <div className="relative my-5 flex flex-col gap-3 rounded-xl border border-white/10 bg-[#24212E]/70 p-4">
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#5B8CFF]" />
            Origin
          </span>
          <span className="text-[#C4B5FD]">ETA Tracking</span>
          <span className="text-[#F5F3FF]">Destination</span>
        </div>

        <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#101014]">
          <motion.div
            animate={{ x: ['-35%', '100%'] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-1/3 rounded-full bg-gradient-to-r from-[#5B8CFF] via-[#C4B5FD] to-[#8B5CF6]"
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>Destination Alarm Ready</span>
          <span className="font-mono text-[#5B8CFF]">Emergency SOS</span>
        </div>
      </div>

      <div className="relative flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span>FIREBASE + GOOGLE MAPS API</span>
        <span className="text-[#5B8CFF]">● LIVE TELEMETRY</span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 // Project Laboratory"
          title="IDEAS INTO INTERACTIVE REALITY."
          subtitle="Immersive engineering case studies transforming everyday challenges into focused digital solutions."
        />

        <div className="mt-14 space-y-10">
          {projects.map((project, idx) => {
            const isViolet = project.accent === 'violet';
            const repoHref =
              project.githubUrl || `${socialLinks.github}?tab=repositories`;
            const hasDedicatedRepo = Boolean(project.githubUrl);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`glass-studio group relative overflow-hidden rounded-[2rem] border border-white/10 p-6 transition-colors duration-300 sm:p-9 ${
                  isViolet
                    ? 'hover:border-[#8B5CF6]/55'
                    : 'hover:border-[#5B8CFF]/55'
                }`}
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  {/* Case Study Details */}
                  <div
                    className={`lg:col-span-7 ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-widest uppercase ${
                          isViolet
                            ? 'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]'
                            : 'border-[#5B8CFF]/40 bg-[#5B8CFF]/15 text-[#93C5FD]'
                        }`}
                      >
                        {project.code}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#F5F3FF] sm:text-4xl">
                      {project.title}
                    </h3>
                    <p
                      className={`mt-1 font-mono text-xs font-semibold tracking-wider uppercase ${
                        isViolet ? 'text-[#C4B5FD]' : 'text-[#5B8CFF]'
                      }`}
                    >
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {project.description}
                    </p>

                    {/* Features Grid */}
                    <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs text-slate-200 sm:text-sm"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isViolet ? 'text-[#8B5CF6]' : 'text-[#5B8CFF]'
                            }`}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack Badges */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-[#101014]/85 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <MagneticButton strength={0.2}>
                        <a
                          href={repoHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={
                            hasDedicatedRepo
                              ? 'Open GitHub repository'
                              : 'Repository placeholder (editable in src/data/projects.ts) — opens GitHub profile'
                          }
                          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#24212E]/80 px-4 py-2.5 text-sm font-medium text-[#F5F3FF] transition-colors hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/15"
                        >
                          <Github className="h-4 w-4 text-[#C4B5FD]" />
                          <span>
                            {hasDedicatedRepo
                              ? 'GitHub Repository'
                              : 'GitHub (Repo Soon)'}
                          </span>
                        </a>
                      </MagneticButton>

                      <MagneticButton strength={0.2}>
                        {project.liveDemoUrl ? (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-[#F5F3FF] px-5 py-2.5 text-sm font-bold text-[#101014] transition-colors hover:bg-[#C4B5FD]"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        ) : (
                          <Link
                            to={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-2 rounded-xl bg-[#F5F3FF] px-5 py-2.5 text-sm font-bold text-[#101014] transition-colors hover:bg-[#C4B5FD]"
                          >
                            <span>Live Demo / Case Study</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        )}
                      </MagneticButton>
                    </div>
                  </div>

                  {/* Animated Visual Preview */}
                  <div
                    className={`lg:col-span-5 ${
                      idx % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <ProjectAnimatedPreview projectId={project.id} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
