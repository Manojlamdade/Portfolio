import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { GlassCard } from '../ui/GlassCard';
import { MagneticButton } from '../ui/MagneticButton';
import { SectionHeader } from '../ui/SectionHeader';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FieldName = keyof FormState;

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validateField = (field: FieldName, value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) {
      return `Please enter your ${field}.`;
    }
    if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address.';
    }
    if (field === 'message' && trimmed.length < 10) {
      return 'Please share at least 10 characters in your message.';
    }
    return '';
  };

  const errors: Partial<Record<FieldName, string>> = {
    name: touched.name ? validateField('name', form.name) : '',
    email: touched.email ? validateField('email', form.email) : '',
    subject: touched.subject ? validateField('subject', form.subject) : '',
    message: touched.message ? validateField('message', form.message) : '',
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleChange = (field: FieldName, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });

    const hasErrors = (['name', 'email', 'subject', 'message'] as FieldName[]).some((f) =>
      Boolean(validateField(f, form[f])),
    );
    if (hasErrors) return;

    const mailSubject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const mailBody = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
    );

    const mailtoLink = `mailto:${portfolioConfig.personal.email}?subject=${mailSubject}&body=${mailBody}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.personal.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="contact" className="relative py-20 pb-28 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Connect &"
          highlight="Collaborate"
          description="Open to software development internships, AI/ML engineering roles, and impactful collaborative projects."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact Details & Quick Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-5 lg:col-span-5"
          >
            <GlassCard enableTilt glowAccent="blue" className="p-6 sm:p-7">
              <h3 className="font-['Space_Grotesk'] text-xl font-bold text-white">
                {portfolioConfig.personal.name}
              </h3>
              <p className="mt-1 text-sm text-[#8ab4ff]">{portfolioConfig.personal.headline}</p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#070710]/60 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#367BFF]/20 text-[#367BFF]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-400">Email</p>
                    <a
                      href={`mailto:${portfolioConfig.personal.email}`}
                      className="block truncate text-sm font-medium text-white hover:text-[#8ab4ff]"
                    >
                      {portfolioConfig.personal.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:border-[#367BFF]/50 hover:text-white"
                  >
                    {copiedEmail ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#070710]/60 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9747FF]/20 text-[#9747FF]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Phone</p>
                    <a
                      href={portfolioConfig.personal.phoneHref}
                      className="text-sm font-medium text-white hover:text-[#8ab4ff]"
                    >
                      {portfolioConfig.personal.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#070710]/60 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-slate-200">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="text-sm font-medium text-white">
                      {portfolioConfig.personal.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Email Me, Call Me, LinkedIn, GitHub */}
              <div className="mt-6 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
                <MagneticButton
                  href={`mailto:${portfolioConfig.personal.email}`}
                  className="rounded-xl bg-gradient-to-r from-[#367BFF] to-[#9747FF] px-4 py-3 text-xs font-semibold text-white shadow-[0_6px_22px_rgba(54,123,255,0.35)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Me</span>
                </MagneticButton>

                <MagneticButton
                  href={portfolioConfig.personal.phoneHref}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold text-white hover:border-[#367BFF]/60 hover:bg-white/10"
                >
                  <Phone className="h-4 w-4 text-[#367BFF]" />
                  <span>Call Me</span>
                </MagneticButton>

                <a
                  href={portfolioConfig.socialLinks.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-slate-100 transition hover:border-[#367BFF]/60 hover:bg-[#367BFF]/15"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#367BFF]" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>

                <a
                  href={portfolioConfig.socialLinks.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-slate-100 transition hover:border-[#9747FF]/60 hover:bg-[#9747FF]/15"
                >
                  <GitHubIcon className="h-4 w-4 text-[#9747FF]" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <GlassCard glowAccent="purple" className="h-full p-6 sm:p-8">
              <h3 className="font-['Space_Grotesk'] text-xl font-bold text-white">
                Send a Direct Message
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Fill out the form below to compose an email directly to{' '}
                <span className="text-slate-200">{portfolioConfig.personal.email}</span>.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-slate-200"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={Boolean(errors.name)}
                      placeholder="Recruiter / Hiring Manager Name"
                      className="w-full rounded-xl border border-white/15 bg-[#070710]/80 px-4 py-3 text-base text-white placeholder-slate-500 transition focus:border-[#367BFF] focus:outline-none sm:text-sm"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-slate-200"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/15 bg-[#070710]/80 px-4 py-3 text-base text-white placeholder-slate-500 transition focus:border-[#367BFF] focus:outline-none sm:text-sm"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-slate-200"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    onBlur={() => handleBlur('subject')}
                    aria-invalid={Boolean(errors.subject)}
                    placeholder="Software Developer / AI-ML Opportunity"
                    className="w-full rounded-xl border border-white/15 bg-[#070710]/80 px-4 py-3 text-base text-white placeholder-slate-500 transition focus:border-[#9747FF] focus:outline-none sm:text-sm"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    onBlur={() => handleBlur('message')}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Tell me about the role, team, or project you'd like to discuss..."
                    className="w-full rounded-xl border border-white/15 bg-[#070710]/80 px-4 py-3 text-base text-white placeholder-slate-500 transition focus:border-[#367BFF] focus:outline-none sm:text-sm"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <MagneticButton
                    type="submit"
                    className="rounded-2xl bg-gradient-to-r from-[#367BFF] to-[#9747FF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(54,123,255,0.38)] hover:opacity-95"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </MagneticButton>

                  <div aria-live="polite" className="text-xs">
                    {submitted && (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-2 text-emerald-300">
                        <Check className="h-3.5 w-3.5" />
                        Email draft opened in your mail client!
                      </span>
                    )}
                  </div>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
