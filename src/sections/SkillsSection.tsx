import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Cpu, Database, Globe, Wrench } from 'lucide-react';
import { GlowCard } from '../components/ui/GlowCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import { skillCategories } from '../data/skills';
import type { SkillCategory } from '../types/portfolio';

const iconMap: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  globe: Globe,
  database: Database,
  cpu: Cpu,
  wrench: Wrench,
};

const orbitPositions = [
  { top: '6%', left: '50%', translate: '-50%, 0' },
  { top: '34%', left: '88%', translate: '-50%, -50%' },
  { top: '80%', left: '76%', translate: '-50%, -50%' },
  { top: '80%', left: '24%', translate: '-50%, -50%' },
  { top: '34%', left: '12%', translate: '-50%, -50%' },
];

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    skillCategories[0].id
  );
  const [hoveredSkill, setHoveredSkill] = useState<{
    categoryId: string;
    name: string;
    note: string;
  } | null>(null);

  const activeCategory =
    skillCategories.find((cat) => cat.id === selectedCategoryId) ??
    skillCategories[0];

  return (
    <section id="skills" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 // Interactive Tech Universe"
          title="THINK. BUILD. EXPLORE."
          subtitle="Hover any node in the constellation or any technology pill below to explore how each tool fits into my workflow."
        />

        {/* Interactive Orbit Constellation + Active Inspector */}
        <div className="mt-14 grid items-center gap-8 lg:grid-cols-12">
          {/* Orbit Visual */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative h-[320px] w-[320px] sm:h-[360px] sm:w-[360px]">
              {/* Concentric orbit rings */}
              <motion.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border border-dashed border-[#8B5CF6]/35"
              />
              <motion.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-14 rounded-full border border-[#5B8CFF]/25"
              />

              {/* Center Core */}
              <div className="glass-studio absolute top-1/2 left-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#8B5CF6]/50 shadow-xl shadow-[#8B5CF6]/20">
                <span className="font-display text-xl font-extrabold text-[#F5F3FF]">
                  NM.
                </span>
                <span className="font-mono text-[9px] tracking-widest text-[#C4B5FD] uppercase">
                  Stack
                </span>
              </div>

              {/* Orbiting Category Nodes */}
              {skillCategories.map((cat, idx) => {
                const Icon = iconMap[cat.iconName];
                const pos = orbitPositions[idx % orbitPositions.length];
                const isSelected = cat.id === selectedCategoryId;

                return (
                  <motion.button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategoryId(cat.id)}
                    onMouseEnter={() => setSelectedCategoryId(cat.id)}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.96 }}
                    style={{
                      top: pos.top,
                      left: pos.left,
                      transform: `translate(${pos.translate})`,
                    }}
                    aria-pressed={isSelected}
                    className={`absolute flex flex-col items-center gap-1 rounded-2xl border px-3 py-2 backdrop-blur-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                      isSelected
                        ? 'z-10 border-[#C4B5FD] bg-[#8B5CF6]/25 text-[#F5F3FF] shadow-lg shadow-[#8B5CF6]/30'
                        : 'border-white/15 bg-[#24212E]/85 text-slate-300 hover:border-[#5B8CFF]/60 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 text-[#C4B5FD]" />
                    <span className="font-mono text-[10px] font-semibold whitespace-nowrap">
                      {cat.title}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Constellation Inspector Panel */}
          <div className="lg:col-span-7">
            <GlowCard className="p-6 sm:p-8" hoverLift={false}>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <span className="font-mono text-xs font-semibold tracking-widest text-[#5B8CFF] uppercase">
                  {activeCategory.orbitLabel}
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  Hover skills to inspect
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold text-[#F5F3FF]">
                {activeCategory.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeCategory.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {activeCategory.skills.map((skill) => {
                  const isHovered =
                    hoveredSkill?.categoryId === activeCategory.id &&
                    hoveredSkill?.name === skill.name;

                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onMouseEnter={() =>
                        setHoveredSkill({
                          categoryId: activeCategory.id,
                          name: skill.name,
                          note: skill.note,
                        })
                      }
                      onFocus={() =>
                        setHoveredSkill({
                          categoryId: activeCategory.id,
                          name: skill.name,
                          note: skill.note,
                        })
                      }
                      className={`rounded-xl border px-4 py-2 font-mono text-xs font-medium transition-all ${
                        isHovered
                          ? 'border-[#5B8CFF] bg-[#5B8CFF]/20 text-[#F5F3FF]'
                          : 'border-white/15 bg-[#101014]/80 text-slate-200 hover:border-[#8B5CF6]/60'
                      }`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 min-h-[3.5rem] rounded-xl border border-white/10 bg-[#101014]/85 px-4 py-3 text-xs text-slate-300 sm:text-sm">
                {hoveredSkill && hoveredSkill.categoryId === activeCategory.id ? (
                  <p>
                    <span className="font-mono font-semibold text-[#C4B5FD]">
                      {hoveredSkill.name}:{' '}
                    </span>
                    {hoveredSkill.note}
                  </p>
                ) : (
                  <p className="text-slate-400">
                    Hover or focus any technology above to read how it supports
                    my engineering builds.
                  </p>
                )}
              </div>
            </GlowCard>
          </div>
        </div>

        {/* Categorized Skill Cards Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.iconName];
            const isActive = category.id === selectedCategoryId;

            return (
              <GlowCard
                key={category.id}
                delay={idx * 0.05}
                className={`flex flex-col justify-between p-6 ${
                  isActive ? 'border-[#8B5CF6]/55' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#F5F3FF]">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {category.description}
                  </p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      title={skill.note}
                      onMouseEnter={() => {
                        setSelectedCategoryId(category.id);
                        setHoveredSkill({
                          categoryId: category.id,
                          name: skill.name,
                          note: skill.note,
                        });
                      }}
                      className="cursor-default rounded-lg border border-white/10 bg-[#101014]/75 px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-[#5B8CFF]/60 hover:text-[#F5F3FF]"
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </GlowCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
