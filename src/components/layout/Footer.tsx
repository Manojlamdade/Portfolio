import { Mail, MapPin, Phone } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#070710]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#367BFF] to-[#9747FF] font-['Space_Grotesk'] text-sm font-bold text-white">
                {portfolioConfig.personal.initials}
              </span>
              <div>
                <p className="font-['Space_Grotesk'] text-base font-bold text-white">
                  {portfolioConfig.personal.name}
                </p>
                <p className="text-xs text-slate-400">{portfolioConfig.personal.headline}</p>
              </div>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-[#367BFF]" />
              {portfolioConfig.personal.location}
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 md:justify-center">
            {portfolioConfig.navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="text-xs font-medium text-slate-400 transition hover:text-white sm:text-sm"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
            <a
              href={`mailto:${portfolioConfig.personal.email}`}
              aria-label="Email Manoj Lamdade"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-[#367BFF]/60 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={portfolioConfig.personal.phoneHref}
              aria-label="Call Manoj Lamdade"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-[#367BFF]/60 hover:text-white"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={portfolioConfig.socialLinks.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Manoj Lamdade LinkedIn Profile"
              className="flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 text-xs font-medium text-slate-200 transition hover:border-[#367BFF]/60 hover:bg-[#367BFF]/15 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4 text-[#367BFF]" />
              LinkedIn
            </a>
            <a
              href={portfolioConfig.socialLinks.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Manoj Lamdade GitHub Profile"
              className="flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 text-xs font-medium text-slate-200 transition hover:border-[#9747FF]/60 hover:bg-[#9747FF]/15 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4 text-[#9747FF]" />
              GitHub
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {portfolioConfig.personal.name}. All rights reserved.</p>
          <p className="font-['JetBrains_Mono']">
            Built with React, TypeScript, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
