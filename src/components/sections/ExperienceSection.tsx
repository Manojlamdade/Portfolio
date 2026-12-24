import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Eye,
  FileBadge2,
  FileUp,
  Plus,
  Trash2,
  Users2,
} from 'lucide-react';
import { portfolioConfig, type CertificationItem } from '../../config/portfolioConfig';
import { GlassCard } from '../ui/GlassCard';
import { ModalDialog } from '../ui/ModalDialog';
import { SectionHeader } from '../ui/SectionHeader';

interface ExperienceSectionProps {
  certifications: CertificationItem[];
  onAttachCertificateFile: (
    certId: string,
    fileUrl: string,
    fileName: string,
    fileType: string,
  ) => void;
  onAddCertification: (cert: CertificationItem) => void;
  onRemoveCertification: (certId: string) => void;
}

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    if (!inView) return;

    const durationMs = 1100;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export function ExperienceSection({
  certifications,
  onAttachCertificateFile,
  onAddCertification,
  onRemoveCertification,
}: ExperienceSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newIssuer, setNewIssuer] = useState('');
  const [newCategory, setNewCategory] = useState('Certification');
  const [newFile, setNewFile] = useState<{ url: string; name: string; type: string } | null>(null);

  const handleFileUpload = (
    certId: string,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAttachCertificateFile(certId, reader.result, file.name, file.type);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleNewCertFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNewFile({ url: reader.result, name: file.name, type: file.type });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreateCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newIssuer.trim()) return;
    onAddCertification({
      id: `custom-cert-${Date.now()}`,
      title: newTitle.trim(),
      issuer: newIssuer.trim(),
      category: newCategory.trim() || 'Certification',
      fileUrl: newFile?.url,
      fileName: newFile?.name,
      fileType: newFile?.type,
    });
    setNewTitle('');
    setNewIssuer('');
    setNewCategory('Certification');
    setNewFile(null);
    setAddModalOpen(false);
  };

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Leadership & Credentials"
          title="Experience &"
          highlight="Certifications"
          description="Proven leadership at national scale paired with verified technical training and certifications."
        />

        {/* Leadership Experience Block */}
        <div className="mt-14 grid gap-7 lg:grid-cols-12 lg:items-stretch">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <GlassCard enableTilt glowAccent="blue" className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#367BFF]/40 bg-[#367BFF]/15 px-3 py-1 font-['JetBrains_Mono'] text-xs text-[#8ab4ff]">
                  <Users2 className="h-3.5 w-3.5" />
                  Leadership Experience
                </div>
                <h3 className="mt-4 font-['Space_Grotesk'] text-xl font-bold text-white sm:text-2xl">
                  {portfolioConfig.leadership.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-300">
                  {portfolioConfig.leadership.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                  {portfolioConfig.leadership.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
                  {portfolioConfig.leadership.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#367BFF]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          </motion.div>

          {/* Animated Statistic Cards */}
          <div className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 sm:gap-5 lg:col-span-7">
            {portfolioConfig.leadership.stats.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                }}
              >
                <GlassCard
                  enableTilt
                  glowAccent={idx % 2 === 0 ? 'blue' : 'purple'}
                  className="flex h-full flex-col justify-center p-5 sm:p-6"
                >
                  <p className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-white min-[380px]:text-3xl sm:text-4xl lg:text-5xl">
                    <span className="bg-gradient-to-r from-[#367BFF] via-[#8ab4ff] to-[#9747FF] bg-clip-text text-transparent">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </span>
                  </p>
                  <p className="mt-2 font-['Space_Grotesk'] text-sm font-semibold text-white sm:text-base">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{stat.detail}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Block */}
        <div className="mt-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white">
                Certifications &amp; Training
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Upload PDF or image copies of your certificates for instant preview.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#367BFF]/50 bg-[#367BFF]/15 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#367BFF]/25"
            >
              <Plus className="h-4 w-4" />
              Upload / Add Certificate
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : idx * 0.08 }}
              >
                <GlassCard enableTilt glowAccent={idx % 2 === 0 ? 'purple' : 'blue'} className="h-full p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-[#367BFF]/25 to-[#9747FF]/25">
                        <Award className="h-5 w-5 text-[#9747FF]" />
                      </div>
                      <div>
                        <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-wider text-[#8ab4ff]">
                          {cert.category}
                        </span>
                        <h4 className="mt-1 font-['Space_Grotesk'] text-lg font-bold text-white">
                          {cert.title}
                        </h4>
                        <p className="mt-1 text-sm font-medium text-slate-300">{cert.issuer}</p>
                        {cert.collaboration && (
                          <p className="mt-0.5 text-xs text-slate-400">{cert.collaboration}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Certificate Upload & Preview Controls */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-[#367BFF]/60 hover:bg-[#367BFF]/15 hover:text-white">
                        <FileUp className="h-3.5 w-3.5 text-[#367BFF]" />
                        <span>{cert.fileUrl ? 'Replace File' : 'Upload Certificate'}</span>
                        <input
                          type="file"
                          accept=".pdf,image/*"
                          onChange={(e) => handleFileUpload(cert.id, e)}
                          className="sr-only"
                        />
                      </label>

                      {cert.fileUrl && (
                        <button
                          type="button"
                          onClick={() => setPreviewCert(cert)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#367BFF]/80 to-[#9747FF]/80 px-3.5 py-2 text-xs font-semibold text-white transition hover:opacity-95"
                        >
                          <Eye className="h-3.5 w-3.5 shrink-0" />
                          <span className="max-w-[180px] truncate">
                            View ({cert.fileName ?? 'Certificate'})
                          </span>
                        </button>
                      )}
                    </div>

                    {(cert.fileUrl || !portfolioConfig.certifications.some((c) => c.id === cert.id)) && (
                      <button
                        type="button"
                        onClick={() => onRemoveCertification(cert.id)}
                        aria-label={`Remove file for ${cert.title}`}
                        className="inline-flex items-center gap-1 rounded-xl border border-red-400/25 bg-red-500/10 px-2.5 py-1.5 text-xs text-red-300 hover:bg-red-500/20"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <ModalDialog
        open={Boolean(previewCert)}
        onClose={() => setPreviewCert(null)}
        title={previewCert?.title ?? 'Certificate Preview'}
        subtitle={previewCert?.issuer}
      >
        {previewCert?.fileUrl && (
          <div className="space-y-4">
            {previewCert.fileType?.includes('pdf') ||
            previewCert.fileUrl.startsWith('data:application/pdf') ? (
              <iframe
                src={previewCert.fileUrl}
                title={previewCert.title}
                className="h-[62dvh] w-full rounded-xl border border-white/10 bg-white"
              />
            ) : (
              <img
                src={previewCert.fileUrl}
                alt={previewCert.title}
                className="mx-auto max-h-[65dvh] rounded-xl border border-white/10 object-contain"
              />
            )}
          </div>
        )}
      </ModalDialog>

      {/* Add New Certificate Modal */}
      <ModalDialog
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add New Certificate"
        subtitle="Add a certification title, issuer, and upload its PDF or image file."
        maxWidthClass="w-[min(92vw,34rem)]"
      >
        <form onSubmit={handleCreateCert} className="space-y-4">
          <div>
            <label htmlFor="cert-title" className="mb-1.5 block text-xs font-medium text-slate-300">
              Certificate Title *
            </label>
            <input
              id="cert-title"
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. AWS Cloud Practitioner"
              className="w-full rounded-xl border border-white/15 bg-[#070710]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#367BFF] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="cert-issuer" className="mb-1.5 block text-xs font-medium text-slate-300">
              Issuing Organization *
            </label>
            <input
              id="cert-issuer"
              type="text"
              required
              value={newIssuer}
              onChange={(e) => setNewIssuer(e.target.value)}
              placeholder="e.g. Coursera / Sololearn / Google"
              className="w-full rounded-xl border border-white/15 bg-[#070710]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#367BFF] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="cert-cat" className="mb-1.5 block text-xs font-medium text-slate-300">
              Category
            </label>
            <input
              id="cert-cat"
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#070710]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#367BFF] focus:outline-none"
            />
          </div>
          <div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#367BFF]/50 bg-[#367BFF]/10 px-4 py-3 text-xs font-medium text-white hover:bg-[#367BFF]/20">
              <FileBadge2 className="h-4 w-4 text-[#367BFF]" />
              <span>{newFile ? `Selected: ${newFile.name}` : 'Attach Certificate File (PDF / Image)'}</span>
              <input
                type="file"
                accept=".pdf,image/*"
                onChange={handleNewCertFile}
                className="sr-only"
              />
            </label>
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              className="rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-[#367BFF] to-[#9747FF] px-5 py-2 text-xs font-semibold text-white"
            >
              Add Certificate
            </button>
          </div>
        </form>
      </ModalDialog>
    </section>
  );
}
