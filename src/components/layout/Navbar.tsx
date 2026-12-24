import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setScrolled(latest > 28);
    });
  }, [scrollY]);

  useEffect(() => {
    const sections = portfolioConfig.navigation
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2.5' : 'py-4'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`glass-panel gradient-border flex items-center justify-between rounded-2xl px-4 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'py-2.5 shadow-[0_14px_40px_rgba(7,7,16,0.75)]'
              : 'py-3'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-2.5 rounded-xl focus-visible:outline-offset-4"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#367BFF] to-[#9747FF] font-['Space_Grotesk'] text-sm font-bold text-white shadow-[0_0_20px_rgba(54,123,255,0.45)] transition-transform duration-300 group-hover:scale-105">
              {portfolioConfig.personal.initials}
            </span>
            <div className="hidden sm:block">
              <p className="font-['Space_Grotesk'] text-sm font-bold tracking-wide text-white">
                {portfolioConfig.personal.name}
              </p>
              <p className="font-['JetBrains_Mono'] text-[10px] text-slate-400">
                AI/ML &amp; Software Dev
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {portfolioConfig.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative rounded-xl px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : 'nav-active-pill'}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-[#367BFF]/45 bg-gradient-to-r from-[#367BFF]/20 to-[#9747FF]/20"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Social Icons + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <a
              href={portfolioConfig.socialLinks.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Manoj Lamdade on LinkedIn (opens in new tab)"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-[#367BFF]/60 hover:bg-[#367BFF]/15 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={portfolioConfig.socialLinks.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Manoj Lamdade on GitHub (opens in new tab)"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-[#9747FF]/60 hover:bg-[#9747FF]/15 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-[#367BFF]/60 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-[#070710]/75 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="glass-panel gradient-border fixed inset-x-4 top-20 z-50 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl p-5 shadow-2xl lg:hidden"
            >
              <ul className="grid grid-cols-2 gap-2">
                {portfolioConfig.navigation.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={() => handleNavClick(item.id)}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                          isActive
                            ? 'border border-[#367BFF]/45 bg-gradient-to-r from-[#367BFF]/20 to-[#9747FF]/20 text-white'
                            : 'border border-white/5 bg-white/[0.03] text-slate-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 flex flex-col items-start gap-2.5 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-xs text-slate-400">Connect with Manoj</span>
                <div className="flex items-center gap-2">
                  <a
                    href={portfolioConfig.socialLinks.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#367BFF]/60"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                  <a
                    href={portfolioConfig.socialLinks.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#9747FF]/60"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
