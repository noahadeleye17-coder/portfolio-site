import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Check,
  Copy,
  Github,
  Linkedin,
  Twitter,
  ExternalLink,
  Clock,
} from 'lucide-react';
import { ProfileData } from '../types';

interface ContactProps {
  profile: ProfileData;
}

export const Contact: React.FC<ContactProps> = ({ profile }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-sand-200/60 dark:bg-sand-900/40 border-t border-sand-300/60 dark:border-sand-850/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gold-50 dark:bg-gold-950/50 border border-gold-200 dark:border-gold-800/50 text-gold-700 dark:text-gold-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-sand-900 dark:text-white tracking-tight">
            Let’s build it.
          </h2>
          <p className="mt-3 text-base text-sand-700 dark:text-sand-500 leading-relaxed">
            Email is the fastest way to reach me — or find me on any of the profiles below.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">

          {/* Direct Email Card */}
          <div className="rounded-2xl bg-white dark:bg-sand-900 p-6 sm:p-7 border border-sand-300 dark:border-sand-850 shadow-xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-gold-50 dark:bg-gold-950/50 text-gold-700 dark:text-gold-400">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-sand-900 dark:text-white">
                  Direct Email
                </h3>
                <p className="text-xs text-sand-600 dark:text-sand-500">
                  Straight to my inbox — no forms, no middlemen
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-sand-100 dark:bg-sand-850/80 border border-sand-300/80 dark:border-sand-800/80">
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-xs sm:text-sm font-semibold text-sand-850 dark:text-sand-300 truncate mr-2 hover:text-gold-700 dark:hover:text-gold-400 transition-colors"
              >
                {profile.email}
              </a>
              <button
                id="contact-copy-email-btn"
                onClick={handleCopyEmail}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold-400 hover:bg-gold-300 text-sand-950 text-xs font-semibold transition-colors"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-sand-600 dark:text-sand-500">
              <Clock className="w-3.5 h-3.5 text-emerald-500" />
              <span>I usually reply within a day</span>
            </div>
          </div>

          {/* Professional Profiles Grid */}
          <div className="rounded-2xl bg-white dark:bg-sand-900 p-6 sm:p-7 border border-sand-300 dark:border-sand-850 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-sand-900 dark:text-white uppercase tracking-wider">
              Profiles & Links
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {profile.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  id={`contact-profile-card-${social.platform}`}
                  href={social.url}
                  target={social.platform === 'email' ? '_self' : '_blank'}
                  rel="noreferrer noopener"
                  className="p-3.5 rounded-xl bg-sand-100 dark:bg-sand-850/60 border border-sand-300/70 dark:border-sand-800/70 hover:border-gold-400 dark:hover:border-gold-600 transition-all group flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-2 rounded-lg bg-white dark:bg-sand-800 text-sand-800 dark:text-sand-300 group-hover:text-gold-700 dark:group-hover:text-gold-400 transition-colors">
                      {social.platform === 'github' && <Github className="w-4 h-4" />}
                      {social.platform === 'linkedin' && <Linkedin className="w-4 h-4" />}
                      {social.platform === 'twitter' && <Twitter className="w-4 h-4" />}
                      {social.platform === 'email' && <Mail className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-sand-900 dark:text-white">
                        {social.label}
                      </div>
                      <div className="text-[11px] text-sand-600 dark:text-sand-500 font-mono truncate">
                        {social.username}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 text-sand-500 group-hover:text-gold-700 dark:group-hover:text-gold-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              ))}
            </div>
          </div>

          {/* Location Card */}
          <div className="p-4 rounded-xl bg-white dark:bg-sand-900 border border-sand-300 dark:border-sand-850 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <div className="font-semibold text-sand-850 dark:text-sand-300">
                Location & Timezone
              </div>
              <div className="text-sand-600 dark:text-sand-500">
                {profile.location} (WAT, UTC+1)
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
