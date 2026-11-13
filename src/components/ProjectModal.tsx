import React, { useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2, Cpu, BarChart3, Code2 } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      id="project-detail-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-sand-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white dark:bg-sand-900 rounded-2xl border border-sand-300 dark:border-sand-850 shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-project-modal-btn"
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-sand-900/60 hover:bg-sand-900 text-white backdrop-blur-xs transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Banner: screenshot when available, styled header otherwise */}
        {project.image ? (
          <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-sand-950">
            <img
              src={project.image}
              alt={project.title}
              decoding="async"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-linear-to-t from-sand-950/90 via-sand-950/40 to-transparent flex items-end p-6 sm:p-8">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gold-600 text-white mb-2 shadow-xs">
                  {project.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{project.title}</h3>
                <p className="text-sm sm:text-base text-sand-400 font-medium mt-1">{project.subtitle}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative w-full bg-sand-950 bg-grid-pattern p-6 sm:p-8 pt-14 sm:pt-16">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gold-600 text-white mb-2 shadow-xs">
              {project.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{project.title}</h3>
            <p className="text-sm sm:text-base text-sand-400 font-medium mt-1">{project.subtitle}</p>
          </div>
        )}

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[calc(85vh-280px)] overflow-y-auto">

          {project.metrics && (
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-gold-50 dark:bg-gold-950/40 border border-gold-200 dark:border-gold-800/60 text-sm">
              <BarChart3 className="w-5 h-5 text-gold-600 dark:text-gold-400 shrink-0" />
              <div>
                <span className="font-semibold text-xs uppercase tracking-wider block text-gold-800 dark:text-gold-300">
                  Highlight
                </span>
                <span className="font-medium text-sand-850 dark:text-sand-300">{project.metrics}</span>
              </div>
            </div>
          )}

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-sand-600 dark:text-sand-500 mb-2">
              Overview
            </h4>
            <p className="text-sand-800 dark:text-sand-400 text-base leading-relaxed">
              {project.fullDescription || project.description}
            </p>
          </div>

          {project.architectureNotes && (
            <div className="p-4 rounded-xl bg-sand-100 dark:bg-sand-850/60 border border-sand-300 dark:border-sand-850">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sand-600 dark:text-sand-500 mb-1.5 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-gold-500" />
                <span>Architecture & System Design</span>
              </h4>
              <p className="text-sm text-sand-800 dark:text-sand-400 leading-relaxed font-mono">
                {project.architectureNotes}
              </p>
            </div>
          )}

          {project.highlights.length > 0 && (
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-sand-600 dark:text-sand-500 mb-3">
                Key Engineering Highlights
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-sand-800 dark:text-sand-400">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-sand-600 dark:text-sand-500 mb-2.5 flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-gold-500" />
              <span>Technologies Used</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 text-xs font-mono font-medium rounded-lg bg-sand-200 dark:bg-sand-850 text-sand-800 dark:text-sand-400 border border-sand-300 dark:border-sand-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-sand-100 dark:bg-sand-850/80 border-t border-sand-300 dark:border-sand-850 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                id="modal-project-github-link"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-sand-900 text-white dark:bg-sand-850 hover:bg-sand-850 dark:hover:bg-sand-800 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                id="modal-project-demo-link"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-gold-400 hover:bg-gold-300 text-sand-950 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Site</span>
              </a>
            )}
          </div>

          <button
            id="modal-close-secondary-btn"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium rounded-xl text-sand-700 dark:text-sand-500 hover:text-sand-900 dark:hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
