import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Bot,
  Clock,
  ExternalLink,
  Layers3,
  Pencil,
  RotateCcw,
  ScanFace,
  Sparkles,
  Trophy,
} from 'lucide-react';
import type { ProjectItem } from '../../config/portfolioConfig';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';
import { GitHubIcon } from '../ui/SocialIcons';
import { ProjectEditorModal } from './ProjectEditorModal';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onUpdateProject: (updated: ProjectItem) => void;
  onResetProjects: () => void;
}

const projectIcons: Record<string, typeof Bot> = {
  'intelligent-conversational-agent': Bot,
  'orsa-26-techfest-platform': Trophy,
  'edutales-ai-storytelling': Sparkles,
  'face-recognition-identity-verification': ScanFace,
};

export function ProjectsSection({
  projects,
  onUpdateProject,
  onResetProjects,
}: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <div className="w-full sm:w-auto">
            <SectionHeader
              eyebrow="Featured Projects"
              title="Built With Code &"
              highlight="Intelligence"
              description="Interactive software, AI/NLP systems, and scalable web experiences. Project repository and live demo links can be configured directly on each card."
              align="left"
            />
          </div>

          <button
            type="button"
            onClick={onResetProjects}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-[#367BFF]/50 hover:text-white"
            title="Restore default project details"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Defaults
          </button>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {projects.map((project, idx) => {
            const Icon = projectIcons[project.id] ?? Layers3;
            const hasGithub = Boolean(project.githubUrl.trim());
            const hasDemo = Boolean(project.liveDemoUrl.trim());

            return (
              <motion.div
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <GlassCard
                  as="article"
                  enableTilt
                  glowAccent={project.accent}
                  className="flex h-full flex-col justify-between p-6 sm:p-7"
                >
                  <div>
                    {/* Optional Uploaded Screenshot Preview or Futuristic Header Visual */}
                    {project.screenshotUrl ? (
                      <div className="relative mb-5 overflow-hidden rounded-xl border border-white/15 bg-[#070710]">
                        <img
                          src={project.screenshotUrl}
                          alt={`${project.title} screenshot`}
                          className="h-44 w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="relative mb-5 flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#101020] via-[#0c0e22] to-[#070710] px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-[#367BFF]/25 to-[#9747FF]/25">
                            <Icon className="h-5 w-5 text-[#8ab4ff]" />
                          </div>
                          <div>
                            <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-wider text-[#8ab4ff]">
                              {project.category}
                            </span>
                            <p className="text-xs text-slate-400">
                              Project #{String(idx + 1).padStart(2, '0')}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setEditingProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-[#367BFF]/60 hover:bg-[#367BFF]/15 hover:text-white"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit / Links
                        </button>
                      </div>
                    )}

                    {/* Title when screenshot is present also needs edit button */}
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-['Space_Grotesk'] text-xl font-bold leading-snug text-white">
                        {project.title}
                      </h3>
                      {project.screenshotUrl && (
                        <button
                          type="button"
                          onClick={() => setEditingProject(project)}
                          aria-label={`Edit ${project.title}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs text-slate-200 hover:border-[#367BFF]/60"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </button>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300/95">
                      {project.description}
                    </p>

                    {/* Features */}
                    <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-slate-300/90 sm:text-sm">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#367BFF] to-[#9747FF]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technology Pills */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-[#070710]/70 px-2.5 py-1 font-['JetBrains_Mono'] text-[11px] text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Link Configuration Footer (Never fabricates URLs) */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                    {hasGithub ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-[#367BFF]/50 bg-[#367BFF]/15 px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#367BFF]/30"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub Repo</span>
                        <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-400"
                        title="Repository link not added yet — click Edit / Links to configure"
                      >
                        <GitHubIcon className="h-4 w-4 opacity-60" />
                        <span>GitHub: Coming Soon</span>
                      </span>
                    )}

                    {hasDemo ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#367BFF] to-[#9747FF] px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(54,123,255,0.35)] transition hover:opacity-95"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-400"
                        title="Live demo link not added yet — click Edit / Links to configure"
                      >
                        <Clock className="h-3.5 w-3.5 text-[#9747FF]/80" />
                        <span>Live Demo: Coming Soon</span>
                      </span>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      <ProjectEditorModal
        project={editingProject}
        onClose={() => setEditingProject(null)}
        onSave={onUpdateProject}
      />
    </section>
  );
}
