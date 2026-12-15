import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Github,
  Layers,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { GlowCard } from '../components/ui/GlowCard';
import { projects } from '../data/projects';
import { socialLinks } from '../data/socialLinks';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-[#F4F4F6]">
          Project Not Found
        </h1>
        <p className="mt-3 text-slate-400">
          The project you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/#projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#F4F4F6] px-5 py-2.5 text-sm font-bold text-[#0B0D14]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </main>
    );
  }

  const repoHref = project.githubUrl || `${socialLinks.github}?tab=repositories`;
  const hasDedicatedRepo = Boolean(project.githubUrl);

  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Portfolio Projects</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mt-8"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1 text-xs font-medium text-violet-300">
          <Layers className="h-3.5 w-3.5" />
          <span>{project.category}</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold text-[#F4F4F6] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-2 text-lg font-medium text-sky-300">
          {project.subtitle}
        </p>

        <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
          {project.longDescription}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={repoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-[#F4F4F6] transition-colors hover:border-violet-400/50"
          >
            <Github className="h-4 w-4 text-violet-300" />
            <span>
              {hasDedicatedRepo
                ? 'View Source on GitHub'
                : 'View GitHub Profile'}
            </span>
          </a>

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F4F4F6] px-5 py-2.5 text-sm font-bold text-[#0B0D14]"
            >
              <span>Open Live Demo</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <GlowCard className="p-6" hoverLift={false}>
            <h2 className="font-display text-lg font-bold text-[#F4F4F6]">
              Implemented Features
            </h2>
            <ul className="mt-4 space-y-3">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </GlowCard>

          <GlowCard className="p-6" hoverLift={false}>
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-sky-400" />
              <h2 className="font-display text-lg font-bold text-[#F4F4F6]">
                Technology Stack
              </h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-slate-400">
              Dedicated repository and live demo URLs can be added anytime in{' '}
              <code className="text-sky-300">src/data/projects.ts</code>.
            </p>
          </GlowCard>
        </div>
      </motion.div>
    </main>
  );
}
