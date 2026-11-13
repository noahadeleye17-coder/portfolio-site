import React, { useState } from 'react';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Check,
  Copy,
  Github,
  Linkedin,
  Twitter,
  ExternalLink,
} from 'lucide-react';
import { ProfileData, Project } from '../types';

interface HeroProps {
  profile: ProfileData;
  onOpenResume: () => void;
  onSelectProject: (project: Project) => void;
}

const getSocialIcon = (platform: string) => {
  switch (platform) {
    case 'github':
      return <Github className="w-4 h-4" />;
    case 'linkedin':
      return <Linkedin className="w-4 h-4" />;
    case 'twitter':
      return <Twitter className="w-4 h-4" />;
    case 'email':
      return <Mail className="w-4 h-4" />;
    default:
      return <ExternalLink className="w-4 h-4" />;
  }
};

export const Hero: React.FC<HeroProps> = ({ profile, onOpenResume, onSelectProject }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const shipLog = profile.projects.filter((project) => project.image).slice(0, 3);

  return (
    <section id="hero" className="relative pt-24 sm:pt-28 lg:pt-24 pb-16 sm:pb-20 overflow-hidden bg-grid-pattern">
      <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-gold-300 via-gold-500 to-gold-700" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-16">

          {/* Left Column: Introduction & Calls to Action */}
          <div className="flex-1 text-center lg:text-left lg:pt-10">

            {/* Availability Pill */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold tracking-wide shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{profile.availability}</span>
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-sand-900 dark:text-white tracking-tight leading-[1.12] mb-5">
              Building useful products from{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-gold-600 via-gold-500 to-gold-700 dark:from-gold-400 dark:via-gold-300 dark:to-gold-500">
                local problems.
              </span>
            </h1>

            {/* Headline / elevator pitch */}
            <p className="text-base sm:text-lg text-sand-700 dark:text-sand-300 leading-relaxed mb-4 max-w-xl mx-auto lg:mx-0">
              {profile.headline}
            </p>

            <p className="text-sm sm:text-base font-medium text-sand-800 dark:text-sand-300 mb-6 tracking-tight">
              {profile.name} — <span className="text-gold-600 dark:text-gold-400 font-semibold">{profile.title}</span>
            </p>

            {/* Location & Copy Email */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm text-sand-700 dark:text-sand-400 mb-8">
              <div className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-gold-500" />
                <span>{profile.location}</span>
              </div>

              <span className="hidden sm:inline text-sand-400 dark:text-sand-800">•</span>

              <button
                id="hero-copy-email-btn"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-sand-200 dark:bg-sand-850 hover:bg-sand-300 dark:hover:bg-sand-800 text-sand-800 dark:text-sand-400 font-mono text-xs transition-colors border border-sand-300 dark:border-sand-800"
                title="Click to copy email address"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Email copied!' : profile.email}</span>
              </button>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-10">
              <a
                id="hero-view-projects-btn"
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-sand-950 bg-gold-400 hover:bg-gold-300 active:bg-gold-500 shadow-sm hover:shadow-md transition-all group"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                id="hero-contact-btn"
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-sand-850 dark:text-sand-200 bg-white dark:bg-sand-850 hover:bg-sand-100 dark:hover:bg-sand-800 border border-sand-400 dark:border-sand-800 shadow-2xs transition-all"
              >
                <Mail className="w-4 h-4 text-gold-500" />
                <span>Get in Touch</span>
              </a>

              <button
                id="hero-cv-btn"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm text-sand-700 dark:text-sand-400 hover:text-sand-900 dark:hover:text-white hover:bg-sand-200 dark:hover:bg-sand-850 transition-colors"
                title="View resume"
              >
                <Download className="w-4 h-4" />
                <span>CV</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <span className="text-xs font-semibold text-sand-600 dark:text-sand-500 uppercase tracking-wider mr-1">
                Profiles:
              </span>
              {profile.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  id={`hero-social-${social.platform}`}
                  href={social.url}
                  target={social.platform === 'email' ? '_self' : '_blank'}
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="p-2.5 rounded-xl text-sand-700 dark:text-sand-400 bg-white dark:bg-sand-900 hover:bg-sand-200 dark:hover:bg-sand-850 border border-sand-300 dark:border-sand-850 shadow-2xs transition-all hover:scale-105 hover:text-gold-600 dark:hover:text-gold-400"
                  title={`${social.label} (${social.username})`}
                >
                  {getSocialIcon(social.platform)}
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Profile card with code snippet & ship log */}
          <div className="w-full max-w-md lg:max-w-lg">
            <div className="relative rounded-3xl bg-white/90 dark:bg-sand-900/90 backdrop-blur-xl p-6 sm:p-7 border border-sand-300/90 dark:border-sand-850 shadow-xl space-y-6">

              {/* Card Header */}
              <div className="flex items-center gap-3.5 pb-5 border-b border-sand-200 dark:border-sand-850">
                <div className="relative">
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover ring-2 ring-gold-500/30 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-sand-900" />
                </div>
                <div>
                  <div className="text-base font-bold text-sand-900 dark:text-white">{profile.name}</div>
                  <div className="text-xs text-gold-600 dark:text-gold-400 font-medium">{profile.title}</div>
                  <div className="text-[11px] text-sand-600 dark:text-sand-500 font-mono mt-0.5">{profile.location} • WAT</div>
                </div>
              </div>

              {/* Code Snippet Card */}
              <div className="rounded-2xl bg-sand-950 text-sand-300 border border-sand-850/90 overflow-hidden text-xs font-mono shadow-inner">
                <div className="flex items-center justify-between px-3.5 py-2 bg-sand-900 border-b border-sand-850">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rust-600" />
                    <span className="w-2.5 h-2.5 rounded-full bg-gold-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="ml-2 text-sand-500">noah.ts</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    shipping
                  </span>
                </div>
                <div className="p-4 leading-relaxed overflow-x-auto scrollbar-none">
                  <p className="text-sand-600">// What I'm building with</p>
                  <p><span className="text-purple-400">const</span> <span className="text-sky-300">noah</span> = {'{'}</p>
                  <p className="pl-4">backend: <span className="text-emerald-300">['Node.js', 'Express', 'MongoDB']</span>,</p>
                  <p className="pl-4">frontend: <span className="text-emerald-300">['React', 'Next.js', 'Tailwind']</span>,</p>
                  <p className="pl-4">ai: <span className="text-emerald-300">['Gemini API', 'mT5 + LoRA']</span>,</p>
                  <p className="pl-4">currently: <span className="text-gold-200">'backend eng @ Markelo'</span>,</p>
                  <p className="pl-4">motto: <span className="text-gold-200">'ship the whole thing'</span>,</p>
                  <p>{'}'};</p>
                </div>
              </div>

              {/* Ship Log */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-sand-600 dark:text-sand-500">
                  <span>recent ship log</span>
                  <span>{shipLog.length} entries</span>
                </div>
                <div className="space-y-2">
                  {shipLog.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="group flex w-full items-center gap-3 rounded-2xl bg-sand-100 dark:bg-sand-850/50 border border-sand-200 dark:border-sand-850 p-2.5 text-left hover:border-gold-500 transition-all"
                    >
                      <img
                        src={project.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-14 w-12 rounded-xl object-cover object-top bg-sand-950"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-bold text-sand-900 dark:text-white group-hover:text-gold-600 dark:group-hover:text-gold-400">
                            {project.title}
                          </span>
                          {project.liveUrl && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" title="Live" />}
                        </div>
                        <p className="truncate text-[11px] text-sand-700 dark:text-sand-500">{project.subtitle}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-sand-500 group-hover:text-gold-500 group-hover:translate-x-0.5 transition-all" />
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
