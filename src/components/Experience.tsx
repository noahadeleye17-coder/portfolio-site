import React from 'react';
import { Globe } from 'lucide-react';
import { ExperienceItem, EducationItem } from '../types';

interface ExperienceProps {
  experiences: ExperienceItem[];
  education: EducationItem[];
}

const NgFlag: React.FC = () => (
  <svg className="ngflag" viewBox="0 0 24 16" aria-label="Nigeria" role="img">
    <rect width="24" height="16" fill="#FFFDF8" />
    <rect width="8" height="16" fill="#008751" />
    <rect x="16" width="8" height="16" fill="#008751" />
    <rect x="0.75" y="0.75" width="22.5" height="14.5" fill="none" stroke="#1A1410" strokeWidth="1.5" />
  </svg>
);

/** Short one-liners for the timeline; the resume keeps the full bullets. */
const SUMMARIES: Record<string, string> = {
  'exp-och': 'Built and shipped the whole platform solo — backend, frontend, AI tooling, deployment.',
  'exp-markelo': 'Designing and maintaining the backend services and REST APIs powering the Markelo platform.',
  'exp-gdg': 'Co-leading the technical team — bootcamps, events, and teaching CS fundamentals on campus.',
};

const shortPeriod = (period: string) => period.replace(/\s*—\s*Present/i, ' — now');

export const Experience: React.FC<ExperienceProps> = ({ experiences, education }) => (
  <section id="road">
    <div className="section-head">
      <span className="label">the road so far</span>
      <h2>Where I&apos;ve worked.</h2>
    </div>
    <p className="section-sub">Founder, engineer, and community lead — all while finishing the degree.</p>
    <div className="timeline">
      {experiences.map((exp) => (
        <div className="trow" key={exp.id}>
          <div className="top">
            <h3>{exp.role}</h3>
            <span className="co">
              ·{' '}
              {exp.id === 'exp-och' ? (
                <a className="inklink" href="https://offcampushub.ng" target="_blank" rel="noopener noreferrer">
                  {exp.company}
                </a>
              ) : (
                exp.company
              )}{' '}
              {exp.id === 'exp-markelo' ? <Globe className="ic" aria-hidden="true" /> : <NgFlag />}
            </span>
            <span className="period">{shortPeriod(exp.period)}</span>
          </div>
          <p>{SUMMARIES[exp.id] ?? exp.description[0]}</p>
          {exp.id === 'exp-och' ? (
            <a className="badge mint" href="https://offcampushub.ng" target="_blank" rel="noopener noreferrer">
              live at offcampushub.ng
            </a>
          ) : (
            <span className="badge">{exp.technologies.slice(0, 2).join(' · ').toLowerCase()}</span>
          )}
        </div>
      ))}
    </div>
    {education[0] && (
      <p className="edu-note">
        + {education[0].degree} at {education[0].institution} — {education[0].period.toLowerCase()}
      </p>
    )}
  </section>
);
