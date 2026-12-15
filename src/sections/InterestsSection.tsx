import {
  BookOpen,
  Calendar,
  Code2,
  Cpu,
  MessageSquare,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { GlowCard } from '../components/ui/GlowCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import { interests } from '../data/skills';
import type { InterestItem } from '../types/portfolio';

const interestIcons: Record<InterestItem['iconName'], typeof BookOpen> = {
  book: BookOpen,
  code: Code2,
  cpu: Cpu,
  trophy: Trophy,
  sparkles: Sparkles,
  message: MessageSquare,
  calendar: Calendar,
};

export function InterestsSection() {
  return (
    <section id="interests" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 // Personal Interests"
          title="CURIOSITY IN MOTION."
          subtitle="Creative, technical, and interpersonal pursuits that keep my perspective sharp and energized."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {interests.map((interest, idx) => {
            const Icon = interestIcons[interest.iconName];
            return (
              <GlowCard
                key={interest.name}
                delay={idx * 0.04}
                className={`p-5 ${
                  idx === interests.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#5B8CFF]/35 bg-[#5B8CFF]/15 text-[#5B8CFF] transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#F5F3FF]">
                      {interest.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {interest.description}
                    </p>
                  </div>
                </div>
              </GlowCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
