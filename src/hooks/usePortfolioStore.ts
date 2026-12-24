import { useCallback, useEffect, useState } from 'react';
import {
  portfolioConfig,
  type CertificationItem,
  type ProjectItem,
} from '../config/portfolioConfig';

const PROJECTS_STORAGE_KEY = 'manoj_portfolio_projects_v1';
const CERTS_STORAGE_KEY = 'manoj_portfolio_certs_v1';

/** Validates that a user-entered URL is either empty or uses http/https. */
export function sanitizeExternalUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    // Allow adding https:// if user omitted scheme? Better require valid URL or prepend https:// cleanly
    try {
      const withHttps = new URL(`https://${trimmed}`);
      if (withHttps.hostname.includes('.')) {
        return withHttps.toString();
      }
    } catch {
      return '';
    }
  }
  return '';
}

function loadStoredProjects(): ProjectItem[] {
  const defaults: ProjectItem[] = portfolioConfig.projects.map((p) => ({ ...p, features: [...p.features], technologies: [...p.technologies] }));
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<ProjectItem>[];
    if (!Array.isArray(parsed)) return defaults;

    const byId = new Map(parsed.filter((item) => item && typeof item.id === 'string').map((item) => [item.id as string, item]));
    return defaults.map((def) => {
      const saved = byId.get(def.id);
      if (!saved) return def;
      return {
        ...def,
        title: typeof saved.title === 'string' && saved.title.trim() ? saved.title : def.title,
        summary: typeof saved.summary === 'string' ? saved.summary : def.summary,
        description: typeof saved.description === 'string' ? saved.description : def.description,
        features: Array.isArray(saved.features) ? saved.features.filter((f): f is string => typeof f === 'string') : def.features,
        technologies: Array.isArray(saved.technologies)
          ? saved.technologies.filter((t): t is string => typeof t === 'string')
          : def.technologies,
        githubUrl: typeof saved.githubUrl === 'string' ? saved.githubUrl : def.githubUrl,
        liveDemoUrl: typeof saved.liveDemoUrl === 'string' ? saved.liveDemoUrl : def.liveDemoUrl,
        screenshotUrl: typeof saved.screenshotUrl === 'string' ? saved.screenshotUrl : def.screenshotUrl,
      };
    });
  } catch {
    return defaults;
  }
}

function loadStoredCerts(): CertificationItem[] {
  const defaults = portfolioConfig.certifications.map((c) => ({ ...c }));
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(CERTS_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as CertificationItem[];
    if (!Array.isArray(parsed) || parsed.length === 0) return defaults;
    return parsed;
  } catch {
    return defaults;
  }
}

export function usePortfolioStore() {
  const [projects, setProjects] = useState<ProjectItem[]>(loadStoredProjects);
  const [certifications, setCertifications] = useState<CertificationItem[]>(loadStoredCerts);
  const [resumePreviewUrl, setResumePreviewUrl] = useState<string>(portfolioConfig.resume.pdfUrl);
  const [resumeFileName, setResumeFileName] = useState<string>(
    portfolioConfig.resume.downloadFilename,
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors (e.g. very large data URLs)
    }
  }, [projects]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CERTS_STORAGE_KEY, JSON.stringify(certifications));
    } catch {
      // Ignore storage quota errors
    }
  }, [certifications]);

  const updateProject = useCallback((updated: ProjectItem) => {
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  }, []);

  const resetProjects = useCallback(() => {
    const defaults = portfolioConfig.projects.map((p) => ({
      ...p,
      features: [...p.features],
      technologies: [...p.technologies],
    }));
    setProjects(defaults);
    try {
      window.localStorage.removeItem(PROJECTS_STORAGE_KEY);
    } catch {
      // noop
    }
  }, []);

  const attachCertificateFile = useCallback(
    (certId: string, fileUrl: string, fileName: string, fileType: string) => {
      setCertifications((prev) =>
        prev.map((c) =>
          c.id === certId ? { ...c, fileUrl, fileName, fileType } : c,
        ),
      );
    },
    [],
  );

  const addCertification = useCallback((cert: CertificationItem) => {
    setCertifications((prev) => [...prev, cert]);
  }, []);

  const removeCustomCertification = useCallback((certId: string) => {
    const isDefault = portfolioConfig.certifications.some((c) => c.id === certId);
    if (isDefault) {
      setCertifications((prev) =>
        prev.map((c) =>
          c.id === certId
            ? { ...c, fileUrl: undefined, fileName: undefined, fileType: undefined }
            : c,
        ),
      );
    } else {
      setCertifications((prev) => prev.filter((c) => c.id !== certId));
    }
  }, []);

  const setTemporaryResume = useCallback((blobUrl: string, fileName: string) => {
    setResumePreviewUrl(blobUrl);
    setResumeFileName(fileName);
  }, []);

  const resetTemporaryResume = useCallback(() => {
    setResumePreviewUrl(portfolioConfig.resume.pdfUrl);
    setResumeFileName(portfolioConfig.resume.downloadFilename);
  }, []);

  return {
    projects,
    updateProject,
    resetProjects,
    certifications,
    attachCertificateFile,
    addCertification,
    removeCustomCertification,
    resumePreviewUrl,
    resumeFileName,
    setTemporaryResume,
    resetTemporaryResume,
  };
}
