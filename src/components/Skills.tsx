import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Project, SkillItem, SkillCategory } from '../types';
import { TechLogo } from './TechLogo';

interface SkillsProps {
  categories: SkillCategory[];
  projects?: Project[];
  onSelectProject?: (project: Project) => void;
}

type StackItem = SkillItem & { category: string };

/** Exact (case-insensitive) match between a skill and project tags, so
    "Go" no longer matches "Mongoose" and "C" no longer matches "Cloudinary". */
const findRelatedProject = (skill: StackItem, projects: Project[]): Project | null => {
  const name = skill.name.toLowerCase();
  return projects.find((project) => project.tags.some((tag) => tag.toLowerCase() === name)) ?? null;
};

export const Skills: React.FC<SkillsProps> = ({ categories, projects = [], onSelectProject }) => {
  const stacks = useMemo<StackItem[]>(
    () => categories.flatMap((category) => category.skills.map((skill) => ({ ...skill, category: category.title }))),
    [categories]
  );
  const [activeSkill, setActiveSkill] = useState<StackItem | null>(null);

  const relatedProject = activeSkill ? findRelatedProject(activeSkill, projects) : null;

  return (
    <section id="skills" className="relative overflow-hidden border-y border-sand-300/60 bg-sand-200/60 py-16 dark:border-sand-850/60 dark:bg-sand-900/40 sm:py-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(240,161,20,0.13),transparent_24rem),radial-gradient(circle_at_85%_90%,rgba(240,161,20,0.07),transparent_22rem)]" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-col items-start justify-between gap-3 sm:mb-11 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-700 dark:text-gold-400">
              <Sparkles className="h-3.5 w-3.5" />
              Tools I build with
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-sand-900 dark:text-white sm:text-4xl">The stack, at a glance.</h2>
          </div>
          <p className="font-mono text-xs text-sand-600 dark:text-sand-500">tap a tile for context</p>
        </div>

        <div className="rounded-[2rem] border border-sand-300 bg-white/75 p-4 shadow-sm backdrop-blur-sm dark:border-sand-850 dark:bg-sand-900/75 sm:p-6">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-6 lg:grid-cols-8">
            {stacks.map((skill, index) => {
              const selected = activeSkill?.name === skill.name;
              return (
                <button
                  key={`${skill.category}-${skill.name}`}
                  type="button"
                  onClick={() => setActiveSkill(selected ? null : skill)}
                  aria-pressed={selected}
                  className={`stack-tile group relative flex min-h-24 flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border px-2 py-3 text-center transition-all duration-300 sm:min-h-28 ${
                    selected
                      ? 'border-gold-500 bg-gold-50 shadow-md ring-2 ring-gold-500/15 dark:bg-gold-950/80'
                      : 'border-sand-200 bg-sand-100/70 hover:-translate-y-1 hover:border-sand-400 hover:bg-white hover:shadow-md dark:border-sand-850 dark:bg-sand-850/45 dark:hover:border-sand-700 dark:hover:bg-sand-850'
                  }`}
                  style={{ animationDelay: `${Math.min(index * 35, 700)}ms` }}
                >
                  <span className="absolute -right-6 -top-6 h-14 w-14 rounded-full bg-gold-500/0 transition-colors duration-300 group-hover:bg-gold-500/10" />
                  <span className="relative flex h-11 w-11 items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 sm:h-12 sm:w-12">
                    <TechLogo name={skill.name} iconSlug={skill.iconSlug} size={42} className="h-10 w-10 sm:h-11 sm:w-11" />
                  </span>
                  <span className="relative text-xs font-bold leading-tight text-sand-800 dark:text-sand-300">{skill.name}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 min-h-11 border-t border-sand-200 pt-4 dark:border-sand-850">
            {activeSkill ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-sand-100 px-3 py-2.5 text-sm dark:bg-sand-950/55">
                <p className="text-sand-800 dark:text-sand-300">
                  <span className="font-bold">{activeSkill.name}</span>
                  <span className="mx-2 text-sand-500">/</span>
                  <span className="text-sand-700 dark:text-sand-500">{activeSkill.category}</span>
                </p>
                {relatedProject && (
                  <button type="button" onClick={() => onSelectProject?.(relatedProject)} className="inline-flex items-center gap-1 font-semibold text-gold-700 transition-colors hover:text-gold-800 dark:text-gold-400">
                    Used in {relatedProject.title}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            ) : (
              <p className="px-1 text-sm text-sand-600 dark:text-sand-500">A compact view of the tools behind the work.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
