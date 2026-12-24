import { motion, useReducedMotion } from 'framer-motion';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

export function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic"
          highlight="Timeline"
          description="Consistent academic performance from foundational schooling to Computer Science and Engineering."
        />

        <div className="relative mt-14">
          {/* Glowing vertical spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-[#367BFF] via-[#9747FF] to-[#367BFF]/20 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10">
            {portfolioConfig.education.map((edu, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={edu.id}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, x: isLeft ? -32 : 32, y: 12 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-start md:items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-5 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-[#367BFF]/70 bg-[#101020] shadow-[0_0_24px_rgba(54,123,255,0.65)] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                  >
                    <GraduationCap className="h-4 w-4 text-[#8ab4ff]" />
                  </div>

                  {/* Card Container */}
                  <div
                    className={`w-full pl-14 md:w-[calc(50%-2.25rem)] md:pl-0 ${
                      isLeft ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <GlassCard
                      enableTilt
                      glowAccent={isLeft ? 'blue' : 'purple'}
                      className="p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#367BFF]/35 bg-[#367BFF]/15 px-3 py-1 font-['JetBrains_Mono'] text-xs text-[#8ab4ff]">
                          <Calendar className="h-3.5 w-3.5" />
                          {edu.period} · {edu.status}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9747FF]/40 bg-[#9747FF]/15 px-3 py-1 font-['JetBrains_Mono'] text-xs font-semibold text-purple-200">
                          <Award className="h-3.5 w-3.5 text-[#9747FF]" />
                          {edu.scoreLabel}: {edu.scoreValue}
                        </span>
                      </div>

                      <h3 className="mt-4 font-['Space_Grotesk'] text-lg font-bold text-white sm:text-xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-300">
                        {edu.institution}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                        {edu.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#367BFF]" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
