import React, { useMemo } from 'react';
import { ArrowUpRight, ExternalLink, FolderGit2, Github, Info, Star } from 'lucide-react';
import { Project } from '../types';

interface ProjectsProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

const GITHUB_USERNAME = 'noahadeleye17-coder';

export const Projects: React.FC<ProjectsProps> = ({ projects, onSelectProject }) => {
  const featuredProjects = useMemo(() => projects.filter((project) => project.featured), [projects]);
  const secondaryProjects = useMemo(() => projects.filter((project) => !project.featured), [projects]);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-gold-200 bg-gold-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-700 dark:border-gold-800/50 dark:bg-gold-950/50 dark:text-gold-400">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>Selected work</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-sand-900 dark:text-white sm:text-4xl">Projects with a purpose.</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {featuredProjects.map((project) => (
            <article key={project.id} className="group reveal-card overflow-hidden rounded-2xl border border-sand-300 bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-sand-400 hover:shadow-lg dark:border-sand-850 dark:bg-sand-900 dark:hover:border-sand-800">
              <div className="relative h-52 overflow-hidden bg-sand-950 sm:h-60">
                <img src={project.image} alt={project.title} loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-linear-to-t from-sand-950/80 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-sand-900/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  <Star className="h-3 w-3 fill-current text-gold-300" />
                  Featured
                </span>
              </div>
              <div className="space-y-4 p-5 sm:p-6">
                <div>
                  <h3 className="text-xl font-bold text-sand-900 dark:text-white">{project.title}</h3>
                  <p className="mt-1 text-sm text-sand-700 dark:text-sand-500">{project.subtitle}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag) => <span key={tag} className="rounded-md border border-sand-300/60 bg-sand-200 px-2 py-0.5 font-mono text-xs text-sand-700 dark:border-sand-800/60 dark:bg-sand-850 dark:text-sand-400">{tag}</span>)}
                </div>
                <div className="flex items-center justify-between border-t border-sand-200 pt-4 dark:border-sand-850">
                  <button type="button" onClick={() => onSelectProject(project)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 transition-colors hover:text-gold-800 dark:text-gold-400">
                    Details <Info className="h-4 w-4" />
                  </button>
                  <div className="flex items-center gap-1">
                    {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer noopener" aria-label={`View ${project.title} on GitHub`} className="project-action"><Github className="h-4 w-4" /></a>}
                    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer noopener" aria-label={`Open ${project.title}`} className="project-action text-gold-600 dark:text-gold-400"><ExternalLink className="h-4 w-4" /></a>}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {secondaryProjects.length > 0 && (
          <div className="mt-14 border-t border-sand-300 pt-10 dark:border-sand-850 sm:mt-20 sm:pt-12">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-gold-700 dark:text-gold-400">Also in the workshop</p>
                <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-sand-900 dark:text-white">More builds.</h3>
              </div>
              <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 text-sm font-semibold text-sand-700 transition-colors hover:text-gold-700 dark:text-sand-400 dark:hover:text-gold-400">All repositories <ArrowUpRight className="h-4 w-4" /></a>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {secondaryProjects.map((project) => (
                <article key={project.id} className="group flex flex-col rounded-2xl border border-sand-300 bg-white p-5 transition-all hover:-translate-y-1 hover:border-sand-400 hover:shadow-md dark:border-sand-850 dark:bg-sand-900 dark:hover:border-sand-800 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-bold text-sand-900 dark:text-white">{project.title}</h4>
                      <p className="mt-1 text-sm text-sand-700 dark:text-sand-500">{project.subtitle}</p>
                    </div>
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer noopener" aria-label={`Open ${project.title} on GitHub`} className="project-action shrink-0"><Github className="h-4 w-4" /></a>
                    )}
                  </div>

                  {project.metrics && (
                    <p className="mt-3 inline-flex items-center gap-1.5 self-start rounded-lg bg-gold-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-gold-800 dark:bg-gold-950/50 dark:text-gold-300">
                      {project.metrics}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => <span key={tag} className="rounded-md border border-sand-300/60 bg-sand-200 px-2 py-0.5 font-mono text-xs text-sand-700 dark:border-sand-800/60 dark:bg-sand-850 dark:text-sand-400">{tag}</span>)}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-sand-200 pt-4 dark:border-sand-850 sm:mt-6">
                    <button type="button" onClick={() => onSelectProject(project)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 transition-colors hover:text-gold-800 dark:text-gold-400">
                      Details <Info className="h-4 w-4" />
                    </button>
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer noopener" aria-label={`Open ${project.title}`} className="project-action text-gold-600 dark:text-gold-400"><ExternalLink className="h-4 w-4" /></a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-xl border border-sand-300 bg-white px-5 py-3 text-sm font-semibold text-sand-800 shadow-xs transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:text-gold-700 dark:border-sand-850 dark:bg-sand-900 dark:text-sand-300 dark:hover:border-gold-600 dark:hover:text-gold-400"
              >
                <Github className="h-4 w-4" />
                See more on GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
