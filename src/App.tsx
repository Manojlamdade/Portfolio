import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Background3D } from './components/effects/Background3D';
import { CustomCursor } from './components/effects/CustomCursor';
import { PageLoader } from './components/effects/PageLoader';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ResumeSection } from './components/sections/ResumeSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { usePortfolioStore } from './hooks/usePortfolioStore';

export function App() {
  const [loading, setLoading] = useState(true);
  const {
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
  } = usePortfolioStore();

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 820);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-xl focus:bg-[#367BFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <PageLoader visible={loading} />
        <CustomCursor />
        <Background3D />
        <Navbar />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection
            projects={projects}
            onUpdateProject={updateProject}
            onResetProjects={resetProjects}
          />
          <EducationSection />
          <ExperienceSection
            certifications={certifications}
            onAttachCertificateFile={attachCertificateFile}
            onAddCertification={addCertification}
            onRemoveCertification={removeCustomCertification}
          />
          <ResumeSection
            resumePreviewUrl={resumePreviewUrl}
            resumeFileName={resumeFileName}
            onTemporaryResume={setTemporaryResume}
            onResetResume={resetTemporaryResume}
          />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
