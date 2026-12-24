import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Cpu,
  Download,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { MagneticButton } from '../ui/MagneticButton';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const photoParallaxY = useTransform(scrollY, [0, 600], [0, 36]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
        delayChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-x-clip pt-24 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Text & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Open to Opportunities Live Indicator */}
            <motion.div variants={itemVariants} className="mb-5 flex flex-wrap items-center gap-3">
              <span className="glass-panel inline-flex items-center gap-2.5 rounded-full border border-emerald-400/35 px-4 py-1.5 text-xs font-medium text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.2)]">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                {portfolioConfig.personal.availabilityBadge}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#367BFF]" />
                {portfolioConfig.personal.location}
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="font-['Space_Grotesk'] text-4xl font-bold tracking-tight text-white uppercase sm:text-6xl lg:text-[4.15rem] lg:leading-[1.06]"
            >
              <span className="block text-white">{portfolioConfig.personal.firstName}</span>
              <span className="bg-gradient-to-r from-[#367BFF] via-[#7c9aff] to-[#9747FF] bg-clip-text text-transparent">
                {portfolioConfig.personal.lastName}
              </span>
            </motion.h1>

            {/* Professional Headline */}
            <motion.p
              variants={itemVariants}
              className="mt-4 font-['Space_Grotesk'] text-lg font-semibold tracking-wide text-slate-100 sm:text-2xl"
            >
              {portfolioConfig.personal.headline}
            </motion.p>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
            >
              &ldquo;{portfolioConfig.personal.tagline}&rdquo;
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <MagneticButton
                href="#projects"
                className="group w-full rounded-2xl bg-gradient-to-r from-[#367BFF] to-[#9747FF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_35px_rgba(54,123,255,0.4)] hover:shadow-[0_14px_45px_rgba(151,71,255,0.55)] sm:w-auto sm:px-7"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                href={portfolioConfig.resume.pdfUrl}
                download={portfolioConfig.resume.downloadFilename}
                className="glass-panel gradient-border gradient-border-hover w-full rounded-2xl px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 sm:w-auto sm:px-7"
              >
                <Download className="h-4 w-4 text-[#367BFF]" />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>

            {/* Quick Social & Contact Strip */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-3 text-xs text-slate-400"
            >
              <span className="font-['JetBrains_Mono'] uppercase tracking-wider text-slate-400">
                Connect:
              </span>
              <a
                href={portfolioConfig.socialLinks.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-[#367BFF]/60 hover:bg-[#367BFF]/15 hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-[#367BFF]" />
                LinkedIn
              </a>
              <a
                href={portfolioConfig.socialLinks.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-[#9747FF]/60 hover:bg-[#9747FF]/15 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-[#9747FF]" />
                GitHub
              </a>
              <a
                href={`mailto:${portfolioConfig.personal.email}`}
                className="inline-flex max-w-full items-center gap-2 truncate rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
              >
                {portfolioConfig.personal.email}
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Prominent Glass Portrait Frame + Floating 3D Tech Elements */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={prefersReducedMotion ? undefined : { y: photoParallaxY }}
            className="relative mx-auto w-full max-w-[24rem] sm:max-w-[26rem] lg:col-span-5"
          >
            {/* Outer Ambient Glow Behind Frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-[#367BFF]/35 via-[#9747FF]/25 to-[#367BFF]/20 opacity-75 blur-3xl"
            />

            {/* Floating 3D Tech Badge — Top Left */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -10, 0], rotate: [-2, 2, -2] }
              }
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-panel gradient-border absolute -top-5 -left-4 z-20 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl sm:flex"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#367BFF]/20 text-[#367BFF]">
                <BrainCircuit className="h-4 w-4" />
              </div>
              <div>
                <p className="font-['JetBrains_Mono'] text-[11px] font-semibold text-white">
                  AI / NLP
                </p>
                <p className="text-[10px] text-slate-400">DialoGPT &amp; GPT-2</p>
              </div>
            </motion.div>

            {/* Floating 3D Tech Badge — Top Right */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, 10, 0], rotate: [2, -2, 2] }
              }
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-panel gradient-border absolute top-10 -right-5 z-20 hidden h-14 w-14 items-center justify-center rounded-2xl shadow-xl sm:flex"
            >
              <Cpu className="h-6 w-6 text-[#9747FF]" />
            </motion.div>

            {/* Floating 3D Tech Badge — Bottom Left */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, 8, 0] }
              }
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-panel gradient-border absolute bottom-14 -left-6 z-20 hidden h-12 w-12 items-center justify-center rounded-2xl shadow-xl sm:flex"
            >
              <Terminal className="h-5 w-5 text-[#367BFF]" />
            </motion.div>

            {/* Floating 3D Tech Badge — Bottom Right */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -12, 0] }
              }
              transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-panel gradient-border absolute -right-3 -bottom-4 z-20 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl sm:flex"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#9747FF]/20 text-[#9747FF]">
                <Code2 className="h-4 w-4" />
              </div>
              <div>
                <p className="font-['JetBrains_Mono'] text-[11px] font-semibold text-white">
                  Full-Stack
                </p>
                <p className="text-[10px] text-slate-400">Python · React · SQL</p>
              </div>
            </motion.div>

            {/* Premium Glass Portrait Frame */}
            <div className="glass-panel gradient-border relative overflow-hidden rounded-[2rem] p-3 shadow-[0_28px_70px_rgba(7,7,16,0.9)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.45rem] bg-[#101020]">
                <img
                  src={portfolioConfig.personal.profileImage.src}
                  alt={portfolioConfig.personal.profileImage.alt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_20%]"
                />

                {/* Subtle bottom gradient for caption readability only — preserves face untouched */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070710]/90 via-[#070710]/40 to-transparent"
                />

                <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between rounded-xl border border-white/15 bg-[#070710]/70 px-3.5 py-2 backdrop-blur-md">
                  <div className="min-w-0">
                    <p className="truncate font-['Space_Grotesk'] text-sm font-semibold text-white">
                      {portfolioConfig.personal.name}
                    </p>
                    <p className="truncate font-['JetBrains_Mono'] text-[11px] text-[#8ab4ff]">
                      B.Tech CSE &apos;27 · AI/ML &amp; SDE
                    </p>
                  </div>
                  <Sparkles className="h-4 w-4 shrink-0 text-[#9747FF]" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
