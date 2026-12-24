import React, { useEffect, useState } from 'react';
import { ImagePlus, RotateCcw, Save, Trash2 } from 'lucide-react';
import type { ProjectItem } from '../../config/portfolioConfig';
import { sanitizeExternalUrl } from '../../hooks/usePortfolioStore';
import { ModalDialog } from '../ui/ModalDialog';

interface ProjectEditorModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSave: (updated: ProjectItem) => void;
}

export function ProjectEditorModal({
  project,
  onClose,
  onSave,
}: ProjectEditorModalProps) {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [technologiesText, setTechnologiesText] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveDemoUrl, setLiveDemoUrl] = useState('');
  const [screenshotUrl, setScreenshotUrl] = useState('');
  const [urlError, setUrlError] = useState('');

  useEffect(() => {
    if (!project) return;
    setTitle(project.title);
    setSummary(project.summary);
    setDescription(project.description);
    setFeaturesText(project.features.join('\n'));
    setTechnologiesText(project.technologies.join(', '));
    setGithubUrl(project.githubUrl);
    setLiveDemoUrl(project.liveDemoUrl);
    setScreenshotUrl(project.screenshotUrl ?? '');
    setUrlError('');
  }, [project]);

  if (!project) return null;

  const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUrlError('Please select a valid image file (PNG, JPG, WEBP) for the screenshot.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setScreenshotUrl(reader.result);
        setUrlError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cleanGithub = githubUrl.trim() ? sanitizeExternalUrl(githubUrl) : '';
    const cleanDemo = liveDemoUrl.trim() ? sanitizeExternalUrl(liveDemoUrl) : '';

    if (githubUrl.trim() && !cleanGithub) {
      setUrlError('Please enter a valid GitHub repository URL starting with https://');
      return;
    }
    if (liveDemoUrl.trim() && !cleanDemo) {
      setUrlError('Please enter a valid Live Demo URL starting with https://');
      return;
    }

    const parsedFeatures = featuresText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const parsedTech = technologiesText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    onSave({
      ...project,
      title: title.trim() || project.title,
      summary: summary.trim() || project.summary,
      description: description.trim() || project.description,
      features: parsedFeatures.length > 0 ? parsedFeatures : project.features,
      technologies: parsedTech.length > 0 ? parsedTech : project.technologies,
      githubUrl: cleanGithub,
      liveDemoUrl: cleanDemo,
      screenshotUrl: screenshotUrl || undefined,
    });
    onClose();
  };

  return (
    <ModalDialog
      open={Boolean(project)}
      onClose={onClose}
      title={`Configure Project: ${project.title}`}
      subtitle="Update project links, description, features, technologies, and optional screenshot preview."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="proj-github"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              GitHub Repository URL (leave blank for Coming Soon)
            </label>
            <input
              id="proj-github"
              type="url"
              value={githubUrl}
              onChange={(e) => {
                setGithubUrl(e.target.value);
                setUrlError('');
              }}
              placeholder="https://github.com/Manojlamdade/repo-name"
              className="w-full rounded-xl border border-white/15 bg-[#070710]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#367BFF] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="proj-demo"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Live Demo URL (leave blank for Coming Soon)
            </label>
            <input
              id="proj-demo"
              type="url"
              value={liveDemoUrl}
              onChange={(e) => {
                setLiveDemoUrl(e.target.value);
                setUrlError('');
              }}
              placeholder="https://your-live-demo.vercel.app"
              className="w-full rounded-xl border border-white/15 bg-[#070710]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#9747FF] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="proj-title"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Project Title
          </label>
          <input
            id="proj-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#070710]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#367BFF] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="proj-desc"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Detailed Description
          </label>
          <textarea
            id="proj-desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#070710]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#367BFF] focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="proj-features"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Key Features (one per line)
            </label>
            <textarea
              id="proj-features"
              rows={4}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#070710]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#367BFF] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="proj-tech"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Technologies (comma-separated)
            </label>
            <textarea
              id="proj-tech"
              rows={4}
              value={technologiesText}
              onChange={(e) => setTechnologiesText(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#070710]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#9747FF] focus:outline-none"
            />
          </div>
        </div>

        {/* Screenshot Upload */}
        <div className="rounded-xl border border-dashed border-white/20 bg-white/[0.02] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-white">Project Screenshot</p>
              <p className="text-[11px] text-slate-400">
                Upload a screenshot image to preview on the project card.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#367BFF]/45 bg-[#367BFF]/15 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[#367BFF]/25">
                <ImagePlus className="h-3.5 w-3.5" />
                <span>{screenshotUrl ? 'Replace Screenshot' : 'Upload Screenshot'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleScreenshotUpload}
                  className="sr-only"
                />
              </label>
              {screenshotUrl && (
                <button
                  type="button"
                  onClick={() => setScreenshotUrl('')}
                  className="inline-flex items-center gap-1 rounded-xl border border-red-400/30 bg-red-500/10 px-2.5 py-1.5 text-xs text-red-300 hover:bg-red-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              )}
            </div>
          </div>

          {screenshotUrl && (
            <div className="mt-3 overflow-hidden rounded-xl border border-white/10">
              <img
                src={screenshotUrl}
                alt={`${title} screenshot preview`}
                className="max-h-44 w-full object-cover"
              />
            </div>
          )}
        </div>

        {urlError && (
          <p role="alert" className="text-xs font-medium text-red-400">
            {urlError}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={() => {
              setGithubUrl('');
              setLiveDemoUrl('');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear URLs
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#367BFF] to-[#9747FF] px-5 py-2 text-xs font-semibold text-white shadow-[0_6px_24px_rgba(54,123,255,0.4)] hover:opacity-95"
            >
              <Save className="h-3.5 w-3.5" />
              Save Changes
            </button>
          </div>
        </div>
      </form>
    </ModalDialog>
  );
}
