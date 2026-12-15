import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { GlowCard } from '../components/ui/GlowCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import { educationList } from '../data/education';

export function EducationSection() {
  return (
    <section id="education" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 // Education"
          title="ACADEMIC FOUNDATION."
          subtitle="Structured engineering education paired with curiosity-driven hands-on exploration."
        />

        <div className="relative mt-14 space-y-8 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-[2px] before:bg-gradient-to-b before:from-[#8B5CF6] before:via-[#5B8CFF]/70 before:to-transparent sm:pl-10 sm:before:left-[15px]">
          {educationList.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative"
            >
              <div
                aria-hidden="true"
                className="absolute -left-6 top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#8B5CF6] bg-[#101014] shadow-md shadow-[#8B5CF6]/30 sm:-left-10 sm:h-8 sm:w-8"
              >
                <GraduationCap className="h-3.5 w-3.5 text-[#C4B5FD] sm:h-4 sm:w-4" />
              </div>

              <GlowCard className="p-6 sm:p-7" hoverLift={false}>
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-3 py-1 font-mono text-[11px] font-medium text-[#C4B5FD]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{edu.status}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-[#F5F3FF] sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[#5B8CFF]">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 self-start rounded-xl border border-white/10 bg-[#101014]/75 px-3 py-1.5 text-xs text-slate-300">
                    <MapPin className="h-3.5 w-3.5 text-[#C4B5FD]" />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {edu.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {edu.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="rounded-lg border border-white/10 bg-[#101014]/75 px-3 py-1.5 font-mono text-xs text-slate-200"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
