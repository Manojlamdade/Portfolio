import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  Globe,
  PlugZap,
  Sparkles,
  Users,
} from 'lucide-react';
import { portfolioConfig, type SkillCategory } from '../../config/portfolioConfig';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

const iconMap: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  brain: BrainCircuit,
  globe: Globe,
  database: Database,
  plug: PlugZap,
  git: GitBranch,
  users: Users,
};

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleSkills =
    selectedCategory === 'all'
      ? portfolioConfig.skills
      : portfolioConfig.skills.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Tools, Stacks &"
          highlight="Capabilities"
          description="Practical technologies I build with across software engineering, AI/ML pipelines, databases, and collaborative delivery."
        />

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-4 py-2 text-xs font-medium transition sm:text-sm ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-[#367BFF] to-[#9747FF] text-white shadow-[0_0_24px_rgba(54,123,255,0.4)]'
                : 'glass-panel border border-white/10 text-slate-300 hover:border-[#367BFF]/50 hover:text-white'
            }`}
          >
            All Domains
          </button>
          {portfolioConfig.skills.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition sm:text-sm ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-[#367BFF] to-[#9747FF] text-white shadow-[0_0_24px_rgba(151,71,255,0.4)]'
                  : 'glass-panel border border-white/10 text-slate-300 hover:border-[#9747FF]/50 hover:text-white'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((category, idx) => {
            const Icon = iconMap[category.iconName];
            const isWide =
              visibleSkills.length === 7 && idx === visibleSkills.length - 1;

            return (
              <motion.div
                key={category.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                }}
                className={isWide ? 'sm:col-span-2 lg:col-span-3' : ''}
              >
                <GlassCard
                  enableTilt
                  glowAccent={category.accent}
                  className="h-full p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-[#367BFF]/25 to-[#9747FF]/25 text-white shadow-inner">
                        <Icon className="h-5 w-5 text-[#8ab4ff]" />
                      </div>
                      <div>
                        <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-white">
                          {category.title}
                        </h3>
                        <p className="text-xs text-slate-400">{category.subtitle}</p>
                      </div>
                    </div>
                    <Sparkles className="h-4 w-4 text-[#9747FF]/70" />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {category.items.map((item) => (
                      <div
                        key={item.name}
                        className="group/chip flex items-center gap-2 rounded-xl border border-white/10 bg-[#070710]/65 px-3.5 py-2 text-sm font-medium text-slate-100 transition hover:border-[#367BFF]/60 hover:bg-[#367BFF]/15"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#367BFF] to-[#9747FF]" />
                        <span>{item.name}</span>
                        {'tag' in item && item.tag && (
                          <span className="rounded-md bg-white/5 px-1.5 py-0.5 font-['JetBrains_Mono'] text-[10px] text-slate-400 group-hover/chip:text-[#8ab4ff]">
                            {item.tag}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
