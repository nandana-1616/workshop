import { Mic, Trophy } from 'lucide-react';
import { GlowCard } from '../components/ui/GlowCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import { achievements } from '../data/achievements';
import type { AchievementItem } from '../types/portfolio';

const iconMap: Record<AchievementItem['iconName'], typeof Trophy> = {
  trophy: Trophy,
  mic: Mic,
};

export function AchievementsSection() {
  return (
    <section id="achievements" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 // Achievements"
          title="MILESTONES & RECOGNITION."
          subtitle="Moments reflecting athletic determination and confident communication."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {achievements.map((item, idx) => {
            const Icon = iconMap[item.iconName];
            const isViolet = item.accent === 'violet';

            return (
              <GlowCard
                key={item.id}
                delay={idx * 0.08}
                className="overflow-hidden p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                      isViolet
                        ? 'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]'
                        : 'border-[#5B8CFF]/40 bg-[#5B8CFF]/15 text-[#5B8CFF]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="font-mono text-xs font-semibold text-slate-500">
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-5">
                  <span
                    className={`font-mono text-[11px] font-semibold tracking-wider uppercase ${
                      isViolet ? 'text-[#C4B5FD]' : 'text-[#5B8CFF]'
                    }`}
                  >
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#F5F3FF]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </GlowCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
