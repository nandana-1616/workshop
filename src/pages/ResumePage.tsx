import { useEffect } from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { isPlaceholderEmail, portfolioConfig } from '../config/portfolio';
import { educationList } from '../data/education';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';
import { socialLinks } from '../data/socialLinks';

export function ResumePage() {
  const { person, contact } = portfolioConfig;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 no-print">
        <Link
          to="/#home"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-[#F5F3FF]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-[#F5F3FF] px-5 py-2.5 text-sm font-bold text-[#101014] transition-colors hover:bg-[#C4B5FD]"
        >
          <Printer className="h-4 w-4" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      <article className="glass-studio rounded-2xl border border-white/10 p-8 sm:p-10 print:border-0 print:bg-white print:p-0 print:text-slate-900">
        <header className="border-b border-white/10 pb-6 print:border-slate-300">
          <h1 className="font-display text-3xl font-extrabold text-[#F5F3FF] print:text-slate-900">
            {person.name}
          </h1>
          <p className="mt-1 text-base font-medium text-[#C4B5FD] print:text-slate-700">
            {person.fullTitle}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-400 print:text-slate-600">
            <span>{person.location}</span>
            {!isPlaceholderEmail(contact.social.email) && (
              <span>{contact.social.email}</span>
            )}
            <span>{socialLinks.github}</span>
            <span>{socialLinks.linkedin}</span>
          </div>
        </header>

        <section className="mt-6">
          <h2 className="text-xs font-bold tracking-wider text-[#5B8CFF] uppercase print:text-slate-800">
            Profile
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 print:text-slate-700">
            {person.personalIntro}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-xs font-bold tracking-wider text-[#5B8CFF] uppercase print:text-slate-800">
            Education
          </h2>
          <div className="mt-3 space-y-3">
            {educationList.map((edu) => (
              <div key={edu.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-[#F5F3FF] print:text-slate-900">
                    {edu.degree}
                  </h3>
                  <span className="text-xs text-slate-400 print:text-slate-600">
                    {edu.status}
                  </span>
                </div>
                <p className="text-sm text-slate-300 print:text-slate-700">
                  {edu.institution} — {edu.location}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-xs font-bold tracking-wider text-[#5B8CFF] uppercase print:text-slate-800">
            Projects
          </h2>
          <div className="mt-3 space-y-4">
            {projects.map((project) => (
              <div key={project.id}>
                <h3 className="font-semibold text-[#F5F3FF] print:text-slate-900">
                  {project.title} — {project.subtitle}
                </h3>
                <p className="mt-1 text-sm text-slate-300 print:text-slate-700">
                  {project.description}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-400 print:text-slate-600">
                  Tech: {project.technologies.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-xs font-bold tracking-wider text-[#5B8CFF] uppercase print:text-slate-800">
            Skills
          </h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {skillCategories.map((cat) => (
              <p
                key={cat.id}
                className="text-sm text-slate-300 print:text-slate-700"
              >
                <span className="font-semibold text-[#F5F3FF] print:text-slate-900">
                  {cat.title}:{' '}
                </span>
                {cat.skills.map((s) => s.name).join(', ')}
              </p>
            ))}
          </div>
        </section>
      </article>

      <p className="mt-4 text-center text-xs text-slate-500 no-print">
        To serve a custom PDF resume directly, set{' '}
        <code className="text-[#C4B5FD]">person.resumeUrl</code> in{' '}
        <code className="text-[#C4B5FD]">src/config/portfolio.ts</code>.
      </p>
    </main>
  );
}
