import React, { useEffect } from 'react';
import { X, Printer, MapPin, Mail, Github, Linkedin, Globe } from 'lucide-react';
import { ProfileData } from '../types';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ProfileData;
}

/* The resume body is deliberately styled as a light paper document in both
   themes — it reads better on screen and prints correctly from dark mode. */
export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, profile }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="resume-preview-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-sand-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="resume-shell relative w-full max-w-4xl bg-white rounded-2xl border border-sand-300 shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Controls Bar */}
        <div id="resume-print-controls" className="flex items-center justify-between px-6 py-4 bg-sand-200 border-b border-sand-300">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm text-sand-850">Resume</span>
            <span className="text-xs text-sand-600 font-mono">({profile.name} — updated Nov 2026)</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="resume-print-btn"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gold-400 hover:bg-gold-300 text-sand-950 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              id="resume-close-modal-btn"
              onClick={onClose}
              className="p-1.5 rounded-lg text-sand-600 hover:text-sand-850 hover:bg-sand-300/60 transition-colors"
              aria-label="Close resume preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div id="resume-print-body" className="p-8 sm:p-12 max-h-[calc(85vh-80px)] overflow-y-auto space-y-8 text-sand-850">

          {/* Resume Header */}
          <div className="border-b border-sand-300 pb-6">
            <h1 className="text-3xl font-extrabold text-sand-900 tracking-tight">{profile.name}</h1>
            <p className="text-lg font-semibold text-gold-700 mt-1">{profile.title}</p>

            <div className="mt-3 flex flex-wrap gap-y-2 gap-x-6 text-xs text-sand-700">
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-sand-500" />
                <span>{profile.email}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sand-500" />
                <span>{profile.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-sand-500" />
                <span>offcampushub.ng</span>
              </div>
              {profile.socialLinks.map((s) => (
                <div key={s.platform} className="flex items-center gap-1.5">
                  {s.platform === 'github' && <Github className="w-3.5 h-3.5 text-sand-500" />}
                  {s.platform === 'linkedin' && <Linkedin className="w-3.5 h-3.5 text-sand-500" />}
                  {s.platform !== 'email' && <span>{s.username}</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-sand-600 mb-2">Summary</h2>
            <p className="text-sm text-sand-800 leading-relaxed">{profile.bioParagraphs.join(' ')}</p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-sand-600 mb-3">Education</h2>
            <div className="space-y-3">
              {profile.education.map((edu) => (
                <div key={edu.id} className="flex flex-wrap items-baseline justify-between text-xs">
                  <div>
                    <span className="font-bold text-sand-900">{edu.degree}</span>
                    <span className="text-sand-700"> — {edu.institution}</span>
                    {edu.honors && (
                      <span className="ml-2 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-gold-50 text-gold-800">
                        {edu.honors}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-sand-600">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-sand-600 mb-4">Experience</h2>
            <div className="space-y-6">
              {profile.experiences.map((exp) => (
                <div key={exp.id} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <h3 className="text-sm font-bold text-sand-900">
                      {exp.role} — <span className="text-gold-700">{exp.company}</span>
                    </h3>
                    <span className="text-xs font-mono text-sand-600">
                      {exp.period} | {exp.location}
                    </span>
                  </div>

                  <ul className="mt-2 space-y-1.5 text-xs text-sand-700">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-gold-500 font-bold">•</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-sand-600 mb-4">Projects</h2>
            <div className="space-y-4">
              {profile.projects.map((project) => (
                <div key={project.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 text-xs">
                    <span className="text-sm font-bold text-sand-900">{project.title}</span>
                    <span className="font-mono text-sand-600">{project.tags.join(', ')}</span>
                  </div>
                  <ul className="space-y-1 text-xs text-sand-700">
                    {project.highlights.slice(0, 2).map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-gold-500 font-bold">•</span>
                        <span className="leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-sand-600 mb-3">Technical Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {profile.skillCategories.map((cat, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-sand-100 border border-sand-200">
                  <span className="font-bold text-sand-900 block mb-1">{cat.title}</span>
                  <span className="text-sand-700">{cat.skills.map((s) => s.name).join(' • ')}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
