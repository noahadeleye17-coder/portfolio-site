import React from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Award, 
  Building2,
  CheckCircle2,
  FileCheck
} from 'lucide-react';
import { ExperienceItem, EducationItem } from '../types';

interface ExperienceProps {
  experiences: ExperienceItem[];
  education: EducationItem[];
}

export const Experience: React.FC<ExperienceProps> = ({ experiences, education }) => {
  return (
    <section id="experience" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gold-50 dark:bg-gold-950/50 border border-gold-200 dark:border-gold-800/50 text-gold-600 dark:text-gold-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career History</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-sand-900 dark:text-white tracking-tight">
            Experience & Education
          </h2>
          <p className="mt-3 text-base text-sand-700 dark:text-sand-400 leading-relaxed">
            Work so far.
          </p>
        </div>

        {/* 2-Column Grid: Work Experience (Left) & Education/Certifications (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Work Experience Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="p-2 rounded-lg bg-gold-50 dark:bg-gold-950/50 text-gold-600 dark:text-gold-400">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-sand-900 dark:text-white">
                Work Experience
              </h3>
            </div>

            <div className="relative border-l-2 border-sand-300 dark:border-sand-850 ml-3 sm:ml-4 space-y-8 pl-6 sm:pl-8">
              {experiences.map((exp, index) => (
                <div key={exp.id} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-white dark:bg-sand-950 border-2 border-gold-600 dark:border-gold-400 group-hover:scale-125 transition-transform" />

                  {/* Card Content */}
                  <div className="rounded-2xl bg-white dark:bg-sand-900 p-5 sm:p-6 border border-sand-300 dark:border-sand-850 shadow-xs hover:border-sand-400 dark:hover:border-sand-800 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="text-base sm:text-lg font-bold text-sand-900 dark:text-white">
                          {exp.role}
                        </h4>
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gold-600 dark:text-gold-400">
                          <Building2 className="w-3.5 h-3.5" />
                          <span>{exp.company}</span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:items-end text-xs text-sand-600 dark:text-sand-400 font-mono">
                        <div className="flex items-center gap-1.5 bg-sand-200 dark:bg-sand-850 px-2.5 py-1 rounded-md">
                          <Calendar className="w-3 h-3" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] mt-1 text-sand-600">
                          <MapPin className="w-3 h-3" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bullet Points */}
                    <ul className="mt-4 space-y-2 text-xs sm:text-sm text-sand-700 dark:text-sand-400">
                      {exp.description.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold-500 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badges */}
                    <div className="mt-5 pt-4 border-t border-sand-200 dark:border-sand-850 flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 text-xs font-mono rounded-md bg-sand-200 dark:bg-sand-850 text-sand-700 dark:text-sand-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="p-2 rounded-lg bg-gold-50 dark:bg-gold-950/50 text-gold-600 dark:text-gold-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-sand-900 dark:text-white">
                Education & Credentials
              </h3>
            </div>

            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-2xl bg-white dark:bg-sand-900 p-5 sm:p-6 border border-sand-300 dark:border-sand-850 shadow-xs hover:border-sand-400 dark:hover:border-sand-800 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className="text-base font-bold text-sand-900 dark:text-white">
                        {edu.degree}
                      </h4>
                      <p className="text-xs sm:text-sm font-semibold text-gold-600 dark:text-gold-400">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-sand-600 dark:text-sand-400 bg-sand-200 dark:bg-sand-850 px-2 py-1 rounded-md shrink-0">
                      {edu.period}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-sand-700 dark:text-sand-400 mt-2 leading-relaxed">
                    {edu.details}
                  </p>

                  {edu.honors && (
                    <div className="mt-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-300 text-xs font-semibold">
                      <Award className="w-3.5 h-3.5 text-amber-600" />
                      <span>{edu.honors}</span>
                    </div>
                  )}
                </div>
              ))}

              {/* Verified Professional Competency Card */}
              <div className="rounded-2xl bg-gradient-to-br from-gold-50 to-gold-100/50 dark:from-gold-950/30 dark:to-sand-900 p-5 sm:p-6 border border-gold-200/80 dark:border-gold-800/50">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-gold-600 text-white shrink-0">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-sand-900 dark:text-white">
                      Current Direction
                    </h4>
                    <p className="text-xs text-sand-700 dark:text-sand-400 mt-1 leading-relaxed">
                      Backend engineering at Markelo, co-leading the GDG on campus at FUTA, and growing Off-Campus Hub — one shipped feature at a time.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
