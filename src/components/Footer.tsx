import React, { useState } from 'react';
import { 
  ArrowUp, 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  Sparkles
} from 'lucide-react';
import { ProfileData } from '../types';

interface FooterProps {
  profile: ProfileData;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const [avatarFailed, setAvatarFailed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="relative overflow-hidden border-t border-sand-300 bg-gradient-to-br from-sand-50 via-sand-100 to-gold-100 dark:border-sand-850 dark:from-sand-950 dark:via-sand-900 dark:to-gold-950 transition-colors">
      <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-gold-400/20 blur-3xl dark:bg-gold-400/10" />
      <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-gold-600/15 blur-3xl dark:bg-gold-600/10" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-10 grid gap-8 overflow-hidden rounded-[2rem] border border-gold-200/60 bg-sand-50/65 p-5 shadow-sm backdrop-blur-sm dark:border-gold-800/50 dark:bg-sand-950/55 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold-200/70 bg-gold-50/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-800 dark:border-gold-800/60 dark:bg-gold-950/60 dark:text-gold-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Still building</span>
            </div>
            <h2 className="max-w-lg text-2xl font-extrabold tracking-tight text-sand-900 dark:text-white sm:text-3xl">
              Good products start with a useful idea.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-sand-700 dark:text-sand-400">
              Thanks for making it all the way down here. I’m always up for turning a rough idea into something people can actually use.
            </p>
          </div>

          <div className="relative mx-auto w-44 rotate-2 rounded-2xl border-4 border-white bg-gold-600 p-1.5 shadow-xl transition-transform duration-300 hover:rotate-0 dark:border-sand-300/20 sm:mr-4">
            <div className="absolute -right-3 -top-4 rounded-full bg-sand-900 px-2.5 py-1 font-mono text-[10px] font-bold text-gold-50 shadow-md dark:bg-gold-400 dark:text-sand-950">
              ship it
            </div>
            <div className="aspect-square overflow-hidden rounded-xl bg-gold-50 dark:bg-sand-850">
              {avatarFailed ? (
                <div className="flex h-full items-center justify-center font-mono text-5xl font-bold text-gold-600 dark:text-gold-400">
                  {profile.name.charAt(0)}
                </div>
              ) : (
                <img
                  src={profile.avatarUrl}
                  alt={`${profile.name} portrait`}
                  onError={() => setAvatarFailed(true)}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              )}
            </div>
            <div className="px-1 pb-0.5 pt-2 text-center font-mono text-[10px] font-bold uppercase tracking-wider text-white">
              fullstack developer
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-sand-200 dark:border-sand-850/80">
          
          {/* Brand & Bio snippet */}
          <div className="text-center md:text-left space-y-2 max-w-sm">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gold-600 dark:bg-gold-500 text-white flex items-center justify-center font-mono font-bold text-xs">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 6 L13 12 L7 18" />
                  <rect x="15" y="15" width="6.5" height="2" rx="1" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <span className="font-bold text-lg text-sand-900 dark:text-white">
                {profile.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-sand-600 dark:text-sand-400">
              {profile.title} • Building useful products from local problems.
            </p>
          </div>

          {/* Quick Section Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-medium text-sand-700 dark:text-sand-400">
            <a href="#about" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">
              Stack
            </a>
            <a href="#experience" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">
              Experience
            </a>
            <a href="#contact" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">
              Contact
            </a>
          </div>

          {/* Social Profiles */}
          <div className="flex items-center gap-3">
            {profile.socialLinks.map((social) => (
              <a
                key={social.platform}
                id={`footer-social-${social.platform}`}
                href={social.url}
                target={social.platform === 'email' ? '_self' : '_blank'}
                rel="noreferrer noopener"
                aria-label={social.label}
                className="p-2.5 rounded-xl bg-sand-200 hover:bg-sand-300 dark:bg-sand-850 dark:hover:bg-sand-800 text-sand-700 dark:text-sand-400 hover:text-gold-600 dark:hover:text-gold-400 transition-all hover:scale-105"
                title={social.label}
              >
                {social.platform === 'github' && <Github className="w-4 h-4" />}
                {social.platform === 'linkedin' && <Linkedin className="w-4 h-4" />}
                {social.platform === 'twitter' && <Twitter className="w-4 h-4" />}
                {social.platform === 'email' && <Mail className="w-4 h-4" />}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sand-600 dark:text-sand-400">
          <div className="flex items-center gap-1.5">
            <span suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              id="back-to-top-btn"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sand-700 dark:text-sand-400 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
