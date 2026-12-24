import { motion, useReducedMotion } from 'framer-motion';
import { Compass, Cpu, Layers, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

const pillarIcons = [Cpu, Layers, Compass] as const;

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering Intelligent"
          highlight="Solutions"
          description="Blending Computer Science fundamentals with AI, Natural Language Processing, and practical software craftsmanship."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Narrative Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <GlassCard enableTilt glowAccent="blue" className="h-full p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#367BFF]/25 to-[#9747FF]/25 text-[#8ab4ff]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-white">
                    Who I Am
                  </h3>
                  <p className="font-['JetBrains_Mono'] text-xs text-slate-400">
                    CSE Undergraduate · Developer · Builder
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-slate-200/95 sm:text-base">
                {portfolioConfig.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <p className="font-['JetBrains_Mono'] text-[11px] text-slate-400 uppercase">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">Moinabad, Telangana</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <p className="font-['JetBrains_Mono'] text-[11px] text-slate-400 uppercase">
                    Degree
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">B.Tech CSE (2023–2027)</p>
                </div>
                <div className="col-span-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:col-span-1">
                  <p className="font-['JetBrains_Mono'] text-[11px] text-slate-400 uppercase">
                    Focus
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#8ab4ff]">SDE · AI / ML · NLP</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Focus Pillars */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {portfolioConfig.about.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx % pillarIcons.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: prefersReducedMotion ? 0 : idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex-1"
                >
                  <GlassCard
                    enableTilt
                    glowAccent={idx % 2 === 0 ? 'purple' : 'blue'}
                    className="h-full p-5 sm:p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-[#367BFF]/20 to-[#9747FF]/20 text-white">
                        <Icon className="h-5 w-5 text-[#8ab4ff]" />
                      </div>
                      <div>
                        <h3 className="font-['Space_Grotesk'] text-base font-semibold text-white sm:text-lg">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-300/90">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
