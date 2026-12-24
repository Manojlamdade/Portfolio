import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Download,
  ExternalLink,
  Eye,
  FileText,
  FileUp,
  RotateCcw,
} from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { GlassCard } from '../ui/GlassCard';
import { MagneticButton } from '../ui/MagneticButton';
import { ModalDialog } from '../ui/ModalDialog';
import { SectionHeader } from '../ui/SectionHeader';

interface ResumeSectionProps {
  resumePreviewUrl: string;
  resumeFileName: string;
  onTemporaryResume: (blobUrl: string, fileName: string) => void;
  onResetResume: () => void;
}

export function ResumeSection({
  resumePreviewUrl,
  resumeFileName,
  onTemporaryResume,
  onResetResume,
}: ResumeSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [viewerOpen, setViewerOpen] = useState(false);

  const isTemporaryOverride = resumePreviewUrl !== portfolioConfig.resume.pdfUrl;

  const handleTestNewPdf = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.type !== 'application/pdf') return;
    const blobUrl = URL.createObjectURL(file);
    onTemporaryResume(blobUrl, file.name);
  };

  return (
    <section id="resume" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Curriculum Vitae"
          title="Resume &"
          highlight="Credentials"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mt-12"
        >
          <GlassCard
            enableTilt
            glowAccent="mixed"
            className="relative overflow-hidden p-7 sm:p-10"
          >
            {/* Ambient accent corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-[#367BFF]/25 to-[#9747FF]/25 blur-3xl"
            />

            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#9747FF]/40 bg-[#9747FF]/15 px-3.5 py-1 font-['JetBrains_Mono'] text-xs text-purple-200">
                  <FileText className="h-3.5 w-3.5 text-[#9747FF]" />
                  {resumeFileName}
                </div>

                <h3 className="mt-4 font-['Space_Grotesk'] text-2xl font-bold text-white sm:text-3xl">
                  {portfolioConfig.resume.heading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {portfolioConfig.resume.description}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <MagneticButton
                    href={resumePreviewUrl}
                    download={portfolioConfig.resume.downloadFilename}
                    className="w-full rounded-2xl bg-gradient-to-r from-[#367BFF] to-[#9747FF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_32px_rgba(54,123,255,0.4)] hover:opacity-95 sm:w-auto"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Resume</span>
                  </MagneticButton>

                  <MagneticButton
                    type="button"
                    onClick={() => setViewerOpen(true)}
                    className="glass-panel gradient-border gradient-border-hover w-full rounded-2xl px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 sm:w-auto"
                  >
                    <Eye className="h-4 w-4 text-[#8ab4ff]" />
                    <span>View Resume</span>
                  </MagneticButton>

                  <a
                    href={resumePreviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs font-medium text-slate-300 transition hover:border-[#367BFF]/50 hover:text-white sm:w-auto"
                  >
                    <span>Open PDF Tab</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Stylized Document Preview Tile */}
              <div className="w-full shrink-0 md:w-56">
                <button
                  type="button"
                  onClick={() => setViewerOpen(true)}
                  className="group relative flex w-full flex-col items-center justify-center rounded-2xl border border-white/15 bg-[#070710]/75 p-6 text-center transition hover:border-[#367BFF]/60 hover:bg-[#101020]/90"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#367BFF]/25 to-[#9747FF]/25 text-white shadow-[0_0_28px_rgba(54,123,255,0.3)] transition-transform duration-300 group-hover:scale-105">
                    <FileText className="h-8 w-8 text-[#8ab4ff]" />
                  </div>
                  <p className="mt-3 font-['Space_Grotesk'] text-sm font-semibold text-white">
                    Click to Preview PDF
                  </p>
                  <p className="mt-1 font-['JetBrains_Mono'] text-[11px] text-slate-400">
                    Desktop &amp; Mobile Ready
                  </p>
                </button>
              </div>
            </div>

            {/* Easy future replacement controls */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-slate-400">
              <p>
                To permanently update your resume later, replace{' '}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-['JetBrains_Mono'] text-[11px] text-slate-200">
                  public/Manoj_Lamdade_Resume.pdf
                </code>
                .
              </p>
              <div className="flex items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-[#367BFF]/50 hover:text-white">
                  <FileUp className="h-3.5 w-3.5 text-[#367BFF]" />
                  <span>Preview Replacement PDF</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleTestNewPdf}
                    className="sr-only"
                  />
                </label>
                {isTemporaryOverride && (
                  <button
                    type="button"
                    onClick={onResetResume}
                    className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs text-slate-300 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Restore Original
                  </button>
                )}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Accessible PDF Preview Modal */}
      <ModalDialog
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
        title={portfolioConfig.resume.downloadFilename}
        subtitle="Manoj Lamdade — Resume PDF Preview"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5">
            <p className="text-xs text-slate-300">
              Viewing original resume PDF. On mobile browsers, you can also open or download directly.
            </p>
            <div className="flex items-center gap-2">
              <a
                href={resumePreviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:border-[#367BFF]/60"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open in New Tab
              </a>
              <a
                href={resumePreviewUrl}
                download={portfolioConfig.resume.downloadFilename}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#367BFF] to-[#9747FF] px-3.5 py-1.5 text-xs font-semibold text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
            </div>
          </div>

          <iframe
            src={`${resumePreviewUrl}#view=FitH`}
            title="Manoj Lamdade Resume PDF"
            className="h-[52dvh] w-full rounded-xl border border-white/15 bg-white sm:h-[64dvh]"
          />
        </div>
      </ModalDialog>
    </section>
  );
}
