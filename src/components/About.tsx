import React from 'react';
import {
  User,
  Terminal,
  ShieldCheck,
  Cpu,
  Zap,
  Users,
  Compass,
  FileText,
  CheckCircle2,
} from 'lucide-react';
import { ProfileData } from '../types';

interface AboutProps {
  profile: ProfileData;
  onOpenResume: () => void;
}

export const About: React.FC<AboutProps> = ({ profile, onOpenResume }) => {
  const coreValues = [
    {
      title: 'Solve real problems first',
      description: 'Off-Campus Hub exists because finding housing near FUTA was genuinely painful — I build things people around me actually need.',
      icon: <Cpu className="w-5 h-5 text-gold-500" />,
    },
    {
      title: 'Ship the whole thing',
      description: 'From database schema to production deployment, I handle the entire stack solo rather than stopping at a prototype.',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />,
    },
    {
      title: 'Keep it clean and fast',
      description: 'Straightforward, well-organized code and responsive interfaces that work well on the low-end devices most of my users actually have.',
      icon: <Zap className="w-5 h-5 text-gold-400" />,
    },
    {
      title: 'Learn by building',
      description: 'Picking up AI integrations, PWA packaging, and model fine-tuning as I need them for real projects, not in isolation.',
      icon: <Users className="w-5 h-5 text-purple-500" />,
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-sand-200/60 dark:bg-sand-900/40 border-y border-sand-300/60 dark:border-sand-850/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gold-50 dark:bg-gold-950/50 border border-gold-200 dark:border-gold-800/50 text-gold-700 dark:text-gold-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <User className="w-3.5 h-3.5" />
            <span>About</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-sand-900 dark:text-white tracking-tight">
            My bio, briefly.
          </h2>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl bg-white dark:bg-sand-900 p-6 sm:p-8 border border-sand-300 dark:border-sand-850 shadow-xs space-y-5">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-sand-900 dark:text-white pb-3 border-b border-sand-200 dark:border-sand-850">
                <Terminal className="w-4 h-4 text-gold-600 dark:text-gold-400" />
                <span>The story so far</span>
              </div>

              {profile.bioParagraphs.map((paragraph, index) => (
                <p key={index} className="text-sand-700 dark:text-sand-300 text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-sand-200 dark:border-sand-850 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-medium text-sand-700 dark:text-sand-400">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>{profile.availability}</span>
                </div>
                <button
                  id="about-resume-cta-btn"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gold-700 dark:text-gold-400 hover:text-gold-800 dark:hover:text-gold-300 transition-colors group"
                >
                  <FileText className="w-4 h-4" />
                  <span>Full CV</span>
                  <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                </button>
              </div>
            </div>

            {/* Quick Facts Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-white dark:bg-sand-900 border border-sand-300 dark:border-sand-850">
                <span className="text-xs text-sand-600 dark:text-sand-500 uppercase tracking-wider font-semibold block">Based in</span>
                <span className="text-sm font-bold text-sand-850 dark:text-sand-300 mt-1 block">Lekki, Lagos</span>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-sand-900 border border-sand-300 dark:border-sand-850">
                <span className="text-xs text-sand-600 dark:text-sand-500 uppercase tracking-wider font-semibold block">Education</span>
                <span className="text-sm font-bold text-sand-850 dark:text-sand-300 mt-1 block">B.Tech CIS, FUTA — class of 2029</span>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-sand-900 border border-sand-300 dark:border-sand-850 col-span-2 sm:col-span-1">
                <span className="text-xs text-sand-600 dark:text-sand-500 uppercase tracking-wider font-semibold block">Right now</span>
                <span className="text-sm font-bold text-sand-850 dark:text-sand-300 mt-1 block">Backend Engineer @ Markelo</span>
              </div>
            </div>
          </div>

          {/* Values & Principles Column */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-lg font-bold text-sand-900 dark:text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-gold-500" />
              <span>What matters</span>
            </h3>

            <div className="space-y-3">
              {coreValues.map((val, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white dark:bg-sand-900 p-5 border border-sand-300 dark:border-sand-850 shadow-xs hover:border-gold-300 dark:hover:border-gold-700/60 transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-2 rounded-lg bg-sand-200 dark:bg-sand-850 shrink-0 mt-0.5">
                      {val.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-sand-900 dark:text-white mb-1">
                        {val.title}
                      </h4>
                      <p className="text-xs text-sand-700 dark:text-sand-400 leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
